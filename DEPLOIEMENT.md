# Déploiement de WASLE sur LWS

Hébergement : **LWS Perso** (mutualisé Apache/PHP) — domaine `wasle-studio.com`.

Le site est un export **100 % statique** de Next.js. Il n'y a aucun serveur Node
à faire tourner : Apache sert des fichiers HTML et exécute les scripts PHP des
formulaires. C'est la seule architecture possible sur une offre mutualisée.

---

## 0. Mise en ligne automatique (recommandée)

Le workflow `.github/workflows/deploy.yml` construit le site et l'envoie sur LWS
par FTP **à chaque push sur `main`, chaque nuit (captures des démos à jour) et à
la demande** (GitHub > Actions > « Captures & mise en ligne » > Run workflow).

À faire une seule fois, dans GitHub > **Settings > Secrets and variables > Actions** :

| Type | Nom | Valeur |
|---|---|---|
| Secret | `FTP_USER` | identifiant FTP (LWS Panel > FTP) |
| Secret | `FTP_PASSWORD` | mot de passe FTP |
| Variable (facultative) | `FTP_HOST` | par défaut `ftp.wasle-studio.com` |
| Variable (facultative) | `FTP_DIR` | par défaut `/` |

Ce que fait l'envoi :

- n'envoie que ce qui a changé, **ne supprime rien** sur le serveur ;
- ne touche jamais `api/_data/` (demandes reçues), `api/_config.php` ni `api/diagnostic.php` ;
- dépose `api/_config.php` (copie du modèle `_config.example.php`) seulement s'il
  n'existe pas encore sur le serveur. Ensuite, c'est la copie du serveur qui fait foi.

> Le dépôt GitHub est **public** : `public/api/_config.php` n'est plus versionné
> (voir `.gitignore`). Ne jamais y committer de jeton ou de mot de passe.
>
> GitHub suspend les tâches planifiées d'un dépôt public après 60 jours sans
> activité : un push ou un lancement manuel les réactive.

L'envoi manuel (sections 2 et 3) reste possible.

---

## 1. Avant le premier déploiement

### a) Créer les adresses e-mail dans le LWS Panel

`panel.lws.fr` → **Administration E-mails** → créer :

| Adresse | Rôle |
|---|---|
| `contact@wasle-studio.com` | reçoit les demandes des formulaires |
| `no-reply@wasle-studio.com` | expéditeur technique des notifications |

L'expéditeur **doit** être une adresse du domaine : c'est ce qui permet aux
enregistrements SPF/DKIM de LWS de signer les mails. Avec une adresse Gmail en
expéditeur, tout partirait en spam.

### b) Vérifier la configuration des formulaires

Ouvrir `public/api/_config.php` et contrôler `mail_to`, `mail_from` et
`allowed_origins`. Ce fichier n'est jamais servi au navigateur.

---

## 2. Construire le site

```bash
npm install
npm run build
```

Le dossier **`out/`** est généré (~33 Mo). Il contient tout ce qui doit être en
ligne : pages HTML, assets, `.htaccess` et le dossier `api/`.

---

## 3. Envoyer les fichiers

Par FTP (FileZilla) ou via le **web FileManager** du LWS Panel :

- Serveur : `ftp.wasle-studio.com` — port 21
- Dossier distant : la racine (`/`)
- **Envoyer le _contenu_ de `out/`, pas le dossier `out` lui-même.**

À la racine du serveur, tu dois voir `index.html`, `.htaccess`, `api/`, `_next/`,
`brand/`, `video/`, etc.

> ⚠️ Le `.htaccess` est un fichier caché. Dans FileZilla : _Serveur → Forcer
> l'affichage des fichiers cachés_, sinon il ne sera jamais envoyé et les URLs
> propres (`/contact`) renverront une erreur 404.

---

## 4. Vérifier que tout fonctionne

### a) Diagnostic automatique

Ouvrir dans le navigateur :

```
https://wasle-studio.com/api/diagnostic.php?token=LE_JETON
```

`LE_JETON` est la valeur `diagnostic_token` de `api/_config.php` **sur le serveur**
(vide = diagnostic désactivé). La mise en ligne automatique n'envoie jamais
`diagnostic.php` : pour un diagnostic, l'envoyer à la main, puis le supprimer.

La page liste `OK` / `ÉCHEC` pour la version de PHP, la disponibilité de
`mail()`, les droits d'écriture et la présence du `.htaccess`.

Pour tester l'envoi d'un vrai e-mail, ajouter `&mail=1` à l'URL.

**Supprime `api/diagnostic.php` du serveur une fois la vérification faite.**

### b) Contrôles manuels

- [ ] `https://wasle-studio.com` s'affiche en HTTPS (cadenas)
- [ ] `http://wasle-studio.com` redirige vers HTTPS
- [ ] `https://www.wasle-studio.com` redirige vers la version sans `www`
- [ ] `/contact`, `/services`, `/le-studio`, `/recrutement` s'ouvrent
- [ ] une URL inexistante affiche la page 404 du site
- [ ] envoyer le formulaire de contact → message de confirmation
- [ ] l'e-mail arrive bien sur `contact@wasle-studio.com` (**vérifier les spams**)
- [ ] même test sur le formulaire de recrutement

### c) Certificat SSL

LWS installe Let's Encrypt automatiquement, mais **seulement après la propagation
du domaine** (1 à 4 h). Si le HTTPS ne répond pas encore, attendre puis vérifier
dans le Panel → _SSL_. Ne pas activer la ligne HSTS du `.htaccess` avant que le
HTTPS fonctionne : elle est volontairement commentée.

---

## 5. Mettre à jour le site plus tard

```bash
npm run build
```

puis ré-envoyer le contenu de `out/` par FTP (en écrasant).

Deux points d'attention :

- Le dossier **`api/_data/`** contient l'historique des soumissions. **Ne pas le
  supprimer** lors d'un ré-envoi.
- L'année du copyright en pied de page est figée au moment du build. Un simple
  rebuild en début d'année suffit à la corriger.

---

## Comment les formulaires fonctionnent

```
Navigateur                    Serveur LWS (Apache + PHP)
  ContactForm.tsx  ──POST──▶  /api/contact.php
                                 ├─ honeypot + délai minimal (anti-robot)
                                 ├─ limite : 5 envois/heure/IP
                                 ├─ validation des champs
                                 ├─ écriture dans api/_data/*.jsonl  ← filet de sécurité
                                 └─ mail() vers contact@wasle-studio.com
```

Chaque soumission est **écrite sur le disque avant l'envoi de l'e-mail**. Même si
la messagerie tombe, aucune demande n'est perdue : elles sont récupérables dans
`api/_data/contact-AAAA-MM.jsonl` par FTP.

Ce dossier contient des **données personnelles** : il est protégé par un
`.htaccess` qui interdit tout accès web. Ne pas le rendre public.

### Fichiers concernés

| Fichier | Rôle |
|---|---|
| `public/api/_config.php` | destinataires, anti-spam, jeton de diagnostic |
| `public/api/_lib.php` | validation, anti-spam, stockage, envoi |
| `public/api/contact.php` | endpoint du formulaire de contact |
| `public/api/recrutement.php` | endpoint du formulaire de candidature |
| `public/api/diagnostic.php` | vérification post-déploiement (à supprimer ensuite) |
| `public/.htaccess` | HTTPS, non-www, URLs propres, 404, cache, sécurité |
| `src/lib/submit.ts` | envoi côté navigateur |

---

## Réalisations et Store : démos en direct

- **Données** : `src/content/showroom.ts` (applications, sites, e-commerce) et
  `src/content/store.ts`. Une démo = une URL en ligne (Vercel, Netlify…).
- **Démo en direct** : la visionneuse affiche l'URL telle quelle. Une mise à jour
  sur Vercel est visible immédiatement, sans rien redéployer ici.
- **Captures des cartes** : `npm run captures` (Chrome requis) régénère
  `public/showroom/` et `src/content/showroom-captures.json`. En production, le
  workflow les refait chaque nuit. Une démo en panne garde sa capture précédente.
- **Ajouter une démo** : ajouter une entrée dans `showroom.ts`, puis vérifier que
  le site accepte d'être affiché dans wasle-studio.com. S'il envoie
  `X-Frame-Options` ou `frame-ancestors`, autoriser
  `frame-ancestors 'self' https://wasle-studio.com https://www.wasle-studio.com`,
  sinon mettre `embeddable: false` (capture + lien).
- **Lien direct à envoyer à un prospect** : bouton « Copier le lien » de la
  visionneuse (ex. `https://wasle-studio.com/realisations#demo-no-waiter`).

---

## Reste à compléter

- **Mentions légales** : nom, prénom et adresse postale de l'éditeur, et nom du
  responsable de la publication (`src/app/mentions-legales/page.tsx`). Ces
  informations sont **obligatoires** en France, y compris sans société.
- **Politique de confidentialité** : nom de l'éditeur
  (`src/app/politique-confidentialite/page.tsx`).
- **Réseaux sociaux** : renseigner les URLs dans `src/content/site.ts`. Tant
  qu'elles valent `"#"`, les liens ne sont pas affichés.
