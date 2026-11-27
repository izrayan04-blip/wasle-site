<?php
/**
 * WASLE — Endpoint du formulaire de candidature.
 * Reçoit le JSON envoyé par src/components/recruitment/RecruitmentForm.tsx
 */

define('WASLE', true);
require __DIR__ . '/_lib.php';

const PROFILE_LABELS = [
    'strategist' => 'Stratège',
    'creative'   => 'Créatif',
    'maker'      => 'Maker',
    'connector'  => 'Connecteur',
    'hybrid'     => 'Profil hybride',
];

wasle_handle(
    'recrutement',
    'Nouvelle candidature',
    [
        'name'         => ['label' => 'Nom',            'required' => true,  'type' => 'text'],
        'email'        => ['label' => 'E-mail',         'required' => true,  'type' => 'email'],
        'country'      => ['label' => 'Pays',           'required' => true,  'type' => 'text'],
        'profile'      => ['label' => 'Profil',         'required' => true,  'type' => 'choice', 'choices' => array_keys(PROFILE_LABELS)],
        'role'         => ['label' => 'Rôle',           'required' => true,  'type' => 'text'],
        'portfolio'    => ['label' => 'Portfolio',      'required' => true,  'type' => 'text'],
        'availability' => ['label' => 'Disponibilités', 'required' => true,  'type' => 'text'],
        'experience'   => ['label' => 'Expérience',     'required' => false, 'type' => 'text'],
        'message'      => ['label' => 'Message',        'required' => true,  'type' => 'text', 'multiline' => true],
    ],
    static function (array $v): array {
        return [
            'Nom et prénom'      => $v['name'],
            'E-mail'             => $v['email'],
            'Pays'               => $v['country'],
            'Profil principal'   => PROFILE_LABELS[$v['profile']] ?? $v['profile'],
            'Rôle / spécialité'  => $v['role'],
            'Portfolio'          => $v['portfolio'],
            'Disponibilités'     => $v['availability'],
            "Niveau d'expérience"=> $v['experience'],
            'Message'            => $v['message'],
        ];
    }
);
