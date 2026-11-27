<?php
/**
 * WASLE — Configuration des endpoints de formulaires.
 *
 * MODÈLE VERSIONNÉ de public/api/_config.php (le vrai fichier n'est pas dans Git :
 * le dépôt est public). La mise en ligne automatique copie ce modèle sur le serveur
 * uniquement s'il n'y existe pas encore ; ensuite, la copie du serveur fait foi.
 *
 * Ce fichier vit sur le serveur LWS. Il n'est JAMAIS envoyé au navigateur :
 * Apache exécute le PHP et ne renvoie que le résultat.
 *
 * ----------------------------------------------------------------------
 * À FAIRE UNE FOIS AVANT LE DÉPLOIEMENT :
 *   1. Créer la boîte contact@wasle-studio.com dans le LWS Panel
 *      (Administration E-mails > Créer une adresse).
 *   2. Vérifier MAIL_TO ci-dessous : c'est là que tu recevras les demandes.
 * ----------------------------------------------------------------------
 */

if (!defined('WASLE')) {
    http_response_code(403);
    exit('Forbidden');
}

return [
    // Où arrivent les messages. Plusieurs destinataires possibles.
    'mail_to' => [
        'contact@wasle-studio.com',
    ],

    // Expéditeur technique. DOIT être une adresse du domaine wasle-studio.com,
    // sinon les mails partent en spam (SPF/DKIM de LWS ne les signeront pas).
    'mail_from'      => 'no-reply@wasle-studio.com',
    'mail_from_name' => 'WASLE — Site web',

    // Domaine autorisé à poster sur ces endpoints (protection anti-abus).
    'allowed_origins' => [
        'https://wasle-studio.com',
        'https://www.wasle-studio.com',
    ],

    // Anti-spam
    'rate_limit_max'     => 5,    // nb max d'envois...
    'rate_limit_window'  => 3600, // ...par IP et par heure (en secondes)
    'min_fill_seconds'   => 3,    // un humain met plus de 3s à remplir le formulaire

    // Jeton protégeant /api/diagnostic.php (vérification post-déploiement).
    // Vide = diagnostic désactivé. Ne jamais versionner un vrai jeton.
    'diagnostic_token' => '',

    // Sauvegarde locale : chaque soumission est écrite dans ce fichier,
    // même si l'e-mail échoue. Rien n'est jamais perdu.
    // Le dossier est protégé par public/api/_data/.htaccess (accès web interdit).
    'storage_dir' => __DIR__ . '/_data',
];
