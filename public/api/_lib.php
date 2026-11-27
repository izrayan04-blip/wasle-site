<?php
/**
 * WASLE — Bibliothèque partagée par les endpoints de formulaires.
 *
 * Responsabilités : lecture/validation de la requête, anti-spam, écriture du
 * journal de secours, envoi de l'e-mail, réponse JSON.
 */

if (!defined('WASLE')) {
    http_response_code(403);
    exit('Forbidden');
}

/** Réponse JSON puis arrêt. */
function wasle_json(int $status, array $payload): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/** Neutralise les retours chariot : empêche l'injection d'en-têtes SMTP. */
function wasle_clean(string $value): string
{
    $value = str_replace(["\r", "\n", "%0a", "%0d"], ' ', $value);
    return trim($value);
}

/** IP du client, en tenant compte d'un éventuel proxy LWS. */
function wasle_client_ip(): string
{
    foreach (['HTTP_CF_CONNECTING_IP', 'HTTP_X_FORWARDED_FOR', 'REMOTE_ADDR'] as $key) {
        if (!empty($_SERVER[$key])) {
            $ip = trim(explode(',', $_SERVER[$key])[0]);
            if (filter_var($ip, FILTER_VALIDATE_IP)) {
                return $ip;
            }
        }
    }
    return '0.0.0.0';
}

/** Crée le dossier de données et le verrouille contre tout accès web. */
function wasle_ensure_storage(string $dir): bool
{
    if (!is_dir($dir) && !@mkdir($dir, 0750, true) && !is_dir($dir)) {
        return false;
    }
    $guard = $dir . '/.htaccess';
    if (!file_exists($guard)) {
        @file_put_contents($guard, implode("\n", [
            '# Accès web interdit : ce dossier contient des données personnelles.',
            '<IfModule mod_authz_core.c>',
            '  Require all denied',
            '</IfModule>',
            '<IfModule !mod_authz_core.c>',
            '  Order allow,deny',
            '  Deny from all',
            '</IfModule>',
            '',
        ]));
    }
    return true;
}

/**
 * Limite le nombre d'envois par IP sur une fenêtre glissante.
 * Retourne true si la requête est autorisée.
 */
function wasle_rate_limit(string $dir, string $ip, int $max, int $window): bool
{
    $file = $dir . '/rate-' . substr(hash('sha256', $ip), 0, 24) . '.json';
    $now  = time();

    $hits = [];
    if (is_readable($file)) {
        $decoded = json_decode((string) @file_get_contents($file), true);
        if (is_array($decoded)) {
            $hits = $decoded;
        }
    }
    // On ne garde que les envois encore dans la fenêtre.
    $hits = array_values(array_filter($hits, static fn($t) => is_int($t) && ($now - $t) < $window));

    if (count($hits) >= $max) {
        return false;
    }

    $hits[] = $now;
    @file_put_contents($file, json_encode($hits), LOCK_EX);
    return true;
}

/** Vérifie que la requête vient bien du site (et pas d'un script tiers). */
function wasle_check_origin(array $allowed): bool
{
    $source = $_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '';
    if ($source === '') {
        // Certains navigateurs/proxys n'envoient rien : on laisse passer,
        // le honeypot et le rate-limit restent en place.
        return true;
    }
    $host = parse_url($source, PHP_URL_HOST);
    foreach ($allowed as $origin) {
        if ($host !== null && $host === parse_url($origin, PHP_URL_HOST)) {
            return true;
        }
    }
    return false;
}

/** Lit le corps JSON de la requête. */
function wasle_read_body(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || $raw === '' || strlen($raw) > 50000) {
        return [];
    }
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

/**
 * Valide les champs selon un schéma.
 * $schema : ['champ' => ['label' => 'Nom', 'required' => bool, 'type' => 'text|email|choice', 'choices' => []]]
 * Retourne ['values' => [...], 'errors' => [...]].
 */
function wasle_validate(array $body, array $schema): array
{
    $values = [];
    $errors = [];

    foreach ($schema as $key => $rule) {
        $raw = isset($body[$key]) && is_scalar($body[$key]) ? (string) $body[$key] : '';
        $val = wasle_clean($raw);

        if ($val === '') {
            if (!empty($rule['required'])) {
                $errors[] = $rule['label'];
            }
            $values[$key] = '';
            continue;
        }

        if (($rule['type'] ?? 'text') === 'email' && !filter_var($val, FILTER_VALIDATE_EMAIL)) {
            $errors[] = $rule['label'];
            $values[$key] = '';
            continue;
        }

        if (($rule['type'] ?? 'text') === 'choice' && !in_array($val, $rule['choices'] ?? [], true)) {
            $errors[] = $rule['label'];
            $values[$key] = '';
            continue;
        }

        // Le message long garde ses retours à la ligne, on le retraite à part.
        if (!empty($rule['multiline'])) {
            $val = trim(str_replace("\r\n", "\n", (string) ($body[$key] ?? '')));
            $val = mb_substr($val, 0, 5000);
        } else {
            $val = mb_substr($val, 0, 500);
        }

        $values[$key] = $val;
    }

    return ['values' => $values, 'errors' => $errors];
}

/** Enregistre la soumission sur le disque (filet de sécurité). */
function wasle_store(string $dir, string $form, array $values, string $ip): void
{
    $line = json_encode([
        'date'   => date('c'),
        'form'   => $form,
        'ip'     => $ip,
        'values' => $values,
    ], JSON_UNESCAPED_UNICODE) . "\n";

    @file_put_contents($dir . '/' . $form . '-' . date('Y-m') . '.jsonl', $line, FILE_APPEND | LOCK_EX);
}

/** Construit et envoie l'e-mail de notification. */
function wasle_send_mail(array $config, string $subject, array $lines, string $replyTo, string $replyName): bool
{
    $to = implode(', ', $config['mail_to']);

    $body = "Nouvelle soumission depuis wasle-studio.com\n";
    $body .= str_repeat('=', 48) . "\n\n";
    foreach ($lines as $label => $value) {
        if ($value === '' || $value === null) {
            continue;
        }
        $body .= $label . " :\n" . $value . "\n\n";
    }
    $body .= str_repeat('-', 48) . "\n";
    $body .= 'Reçu le ' . date('d/m/Y à H:i') . "\n";

    $from = sprintf('%s <%s>', $config['mail_from_name'], $config['mail_from']);

    $headers = [
        'From: ' . $from,
        'Reply-To: ' . ($replyName !== '' ? sprintf('%s <%s>', $replyName, $replyTo) : $replyTo),
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
        'X-Mailer: WASLE-Site',
    ];

    // L'encodage MIME du sujet évite les accents cassés dans les clients mail.
    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

    return @mail(
        $to,
        $encodedSubject,
        $body,
        implode("\r\n", $headers),
        '-f' . $config['mail_from']
    );
}

/**
 * Enchaîne toutes les vérifications communes puis traite la soumission.
 * Ne retourne jamais : termine par une réponse JSON.
 */
function wasle_handle(string $formName, string $subject, array $schema, callable $buildLines): void
{
    $config = require __DIR__ . '/_config.php';

    header('X-Robots-Tag: noindex');

    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        wasle_json(405, ['ok' => false, 'error' => 'Méthode non autorisée.']);
    }

    if (!wasle_check_origin($config['allowed_origins'])) {
        wasle_json(403, ['ok' => false, 'error' => 'Origine non autorisée.']);
    }

    $body = wasle_read_body();
    if ($body === []) {
        wasle_json(400, ['ok' => false, 'error' => 'Requête invalide.']);
    }

    // Honeypot : rempli uniquement par les robots. On répond OK pour ne pas
    // signaler au spammeur que le piège a fonctionné.
    if (!empty($body['website'])) {
        wasle_json(200, ['ok' => true]);
    }

    // Délai de remplissage minimal (si le front l'a transmis).
    // Un `elapsed` négatif signifie une horloge client décalée, pas un robot :
    // on ne rejette que la fenêtre [0, min_fill_seconds[ pour ne jamais perdre
    // une demande légitime.
    if (!empty($body['_ts']) && is_numeric($body['_ts'])) {
        $elapsed = time() - ((int) $body['_ts'] / 1000);
        if ($elapsed >= 0 && $elapsed < $config['min_fill_seconds']) {
            wasle_json(200, ['ok' => true]);
        }
    }

    if (empty($body['consent'])) {
        wasle_json(422, ['ok' => false, 'error' => 'Le consentement est requis.']);
    }

    $result = wasle_validate($body, $schema);
    if ($result['errors'] !== []) {
        wasle_json(422, [
            'ok'     => false,
            'error'  => 'Champs invalides : ' . implode(', ', $result['errors']) . '.',
        ]);
    }
    $values = $result['values'];

    $ip = wasle_client_ip();

    if (!wasle_ensure_storage($config['storage_dir'])) {
        // On continue quand même : mieux vaut un e-mail sans journal que rien.
        error_log('WASLE : dossier de stockage inaccessible.');
    } elseif (!wasle_rate_limit($config['storage_dir'], $ip, $config['rate_limit_max'], $config['rate_limit_window'])) {
        wasle_json(429, [
            'ok'    => false,
            'error' => 'Trop de demandes envoyées. Réessayez dans une heure ou écrivez-nous directement.',
        ]);
    }

    wasle_store($config['storage_dir'], $formName, $values, $ip);

    $sent = wasle_send_mail(
        $config,
        $subject . ' — ' . ($values['name'] ?? 'inconnu'),
        $buildLines($values),
        $values['email'] ?? $config['mail_from'],
        $values['name'] ?? ''
    );

    if (!$sent) {
        // La soumission est sauvegardée : on le dit sans alarmer l'utilisateur.
        error_log('WASLE : échec de mail() pour le formulaire ' . $formName);
        wasle_json(200, ['ok' => true, 'stored_only' => true]);
    }

    wasle_json(200, ['ok' => true]);
}
