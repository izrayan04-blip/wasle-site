<?php
/**
 * WASLE — Diagnostic post-déploiement.
 *
 * Vérifie que l'hébergement LWS est correctement configuré pour les formulaires.
 *
 * Usage : https://wasle-studio.com/api/diagnostic.php?token=LE_JETON
 *         ajouter &mail=1 pour recevoir un e-mail de test.
 *
 * Supprime ce fichier du serveur une fois que tout est validé.
 */

define('WASLE', true);
$config = require __DIR__ . '/_config.php';
require __DIR__ . '/_lib.php';

$token = (string) ($config['diagnostic_token'] ?? '');
if ($token === '' || !hash_equals($token, (string) ($_GET['token'] ?? ''))) {
    http_response_code(404);
    exit('Not found');
}

header('Content-Type: text/plain; charset=utf-8');
header('X-Robots-Tag: noindex');

$ok   = static fn(bool $c) => $c ? 'OK   ' : 'ÉCHEC';
$dir  = $config['storage_dir'];

echo "WASLE — diagnostic de l'hébergement\n";
echo str_repeat('=', 48) . "\n\n";

echo "Version de PHP        : " . PHP_VERSION . "\n";
echo $ok(version_compare(PHP_VERSION, '7.4', '>=')) . " PHP >= 7.4 requis\n\n";

echo $ok(function_exists('mail')) . " la fonction mail() est disponible\n";
echo $ok(wasle_ensure_storage($dir)) . " le dossier de sauvegarde est créable : {$dir}\n";
echo $ok(is_writable($dir)) . " le dossier de sauvegarde est accessible en écriture\n";
echo $ok(file_exists($dir . '/.htaccess')) . " le dossier de sauvegarde est protégé (.htaccess présent)\n\n";

echo "Destinataire(s)       : " . implode(', ', $config['mail_to']) . "\n";
echo "Expéditeur            : " . $config['mail_from'] . "\n";
echo "Origines autorisées   : " . implode(', ', $config['allowed_origins']) . "\n";
echo "Ton adresse IP        : " . wasle_client_ip() . "\n";
echo "HTTPS actif           : " . (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off' ? 'oui' : 'non') . "\n\n";

// Vérifie que le .htaccess racine fait bien son travail sur les URLs propres.
$root = dirname(__DIR__);
echo $ok(file_exists($root . '/.htaccess')) . " le .htaccess racine est présent\n";
echo $ok(file_exists($root . '/index.html')) . " le site est bien déployé (index.html présent)\n";
echo $ok(file_exists($root . '/contact.html')) . " la page contact est présente\n\n";

if (!empty($_GET['mail'])) {
    $sent = wasle_send_mail(
        $config,
        'Test de configuration',
        ['Résultat' => "Si tu lis ce message, l'envoi d'e-mail fonctionne sur wasle-studio.com."],
        $config['mail_from'],
        'Diagnostic'
    );
    echo $ok($sent) . " envoi d'un e-mail de test vers " . implode(', ', $config['mail_to']) . "\n";
    echo "     (mail() a répondu " . ($sent ? 'true' : 'false') . " — vérifie ta boîte, spam compris)\n";
} else {
    echo "Ajoute &mail=1 à l'URL pour envoyer un e-mail de test.\n";
}
