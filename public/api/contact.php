<?php
/**
 * WASLE — Endpoint du formulaire de contact.
 * Reçoit le JSON envoyé par src/components/forms/ContactForm.tsx
 */

define('WASLE', true);
require __DIR__ . '/_lib.php';

const SERVICE_LABELS = [
    'contenu'   => 'Création de contenu',
    'site'      => 'Site vitrine',
    'landing'   => 'Landing page',
    'solution'  => 'Démo ou projet du Store',
    'plusieurs' => 'Plusieurs services',
];

wasle_handle(
    'contact',
    'Nouvelle demande de projet',
    [
        'name'       => ['label' => 'Nom',        'required' => true,  'type' => 'text'],
        'email'      => ['label' => 'E-mail',     'required' => true,  'type' => 'email'],
        'company'    => ['label' => 'Entreprise', 'required' => false, 'type' => 'text'],
        'phone'      => ['label' => 'Téléphone',  'required' => false, 'type' => 'text'],
        'service'    => ['label' => 'Service',    'required' => true,  'type' => 'choice', 'choices' => array_keys(SERVICE_LABELS)],
        'budget'     => ['label' => 'Budget',     'required' => false, 'type' => 'text'],
        'deadline'   => ['label' => 'Délai',      'required' => false, 'type' => 'text'],
        'references' => ['label' => 'Références', 'required' => false, 'type' => 'text'],
        'message'    => ['label' => 'Message',    'required' => true,  'type' => 'text', 'multiline' => true],
    ],
    static function (array $v): array {
        return [
            'Nom et prénom'       => $v['name'],
            'E-mail'              => $v['email'],
            'Téléphone'           => $v['phone'],
            'Entreprise / projet' => $v['company'],
            'Service recherché'   => SERVICE_LABELS[$v['service']] ?? $v['service'],
            'Budget indicatif'    => $v['budget'],
            'Délai souhaité'      => $v['deadline'],
            'Références'          => $v['references'],
            'Description'         => $v['message'],
        ];
    }
);
