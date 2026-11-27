# WASLE — Site vitrine

Site vitrine officiel de **WASLE** — _Digital Marketing Systems_ · « De l'idée à l'impact. »

Studio collectif de marketing digital, 100 % à distance. Deux services au lancement : **création de contenu pour les réseaux sociaux** et **sites vitrines & landing pages**.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (design tokens WASLE)
- **Framer Motion** (animations, scroll, section épinglée, reduced-motion)
- **React Hook Form** + **Zod** (formulaires + validation)
- **Lucide Icons**
- Déploiement : **Vercel**

## Prérequis

- Node.js **18.18+** (recommandé : Node 20 ou 22)
- npm (fourni avec Node)

## Installation

```bash
cd wasle-site
npm install
cp .env.example .env.local   # puis renseigner les variables
npm run dev
```

Le site tourne sur http://localhost:3000

> ℹ️ Les polices Orbitron et Raleway sont chargées automatiquement via `next/font/google` au premier build (connexion internet requise lors du build).

## Variables d'environnement

Voir `.env.example` :

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL publique (SEO, sitemap, OG). Ex : `https://wasle-studio.vercel.app` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | E-mail affiché (placeholder tant que le domaine n'est pas choisi) |
| `NEXT_PUBLIC_FORMSPREE_CONTACT_ID` | ID Formspree du formulaire de contact |
| `NEXT_PUBLIC_FORMSPREE_RECRUITMENT_ID` | ID Formspree du formulaire de candidature |

### Formulaires (Formspree)

Les formulaires sont **fonctionnels visuellement** dès maintenant : sans ID Formspree, l'envoi est simulé et affiche le message de confirmation (rendu visuel).
Pour activer l'envoi réel :

1. Créer un compte sur https://formspree.io
2. Créer deux formulaires (contact + recrutement), récupérer leurs IDs
3. Renseigner `NEXT_PUBLIC_FORMSPREE_CONTACT_ID` et `NEXT_PUBLIC_FORMSPREE_RECRUITMENT_ID`

> Migration possible vers Resend + route API une fois l'adresse e-mail professionnelle créée.

## Page Studio — globe 3D

La page `/le-studio` intègre un **globe interactif** (Three.js) : parcours automatique recentrant chaque pays (longitude + latitude + zoom), pauses sur le Maghreb et Madagascar, fiches au survol (persistance 3 s, plusieurs simultanées), rotation/zoom manuels, réseau de nœuds en fond, alternative accessible et respect de `prefers-reduced-motion`.

- Dépendance : **three** (déjà dans `package.json`). Le composant `InteractiveGlobe` est chargé **dynamiquement, client uniquement** (`ssr: false`) via `GlobeClient`.
- **Texture de la Terre** : chargée depuis un CDN (`unpkg.com/three-globe/example/img/earth-night.jpg`). Pour éviter toute dépendance externe, télécharge ce fichier dans `public/textures/earth-night.jpg` et remplace la constante `EARTH_TEXTURE` par `/textures/earth-night.jpg` dans `src/components/studio/InteractiveGlobe.tsx`. En cas d'échec de chargement, un repli sombre s'affiche automatiquement.
- Données modifiables dans `src/content/studioLocations.ts` (localisations, connexions, parcours).

## Scripts

```bash
npm run dev     # développement
npm run build   # build de production
npm run start   # serveur de production (après build)
npm run lint    # lint
```

## Structure

```
src/
  app/                 pages (App Router) + sitemap / robots / manifest / 404 / icon
  components/
    ui/                primitives (Button, Card, Section, Field, Badge…)
    graphics/          fond aurora, grille, réseau de nœuds, cadres HUD
    layout/            Header, Footer, ScrollProgress, CookieBanner, Logo
    sections/          Hero, Positioning, MethodPinned, WhyWasle, Projects…
    forms/             ContactForm, ApplicationForm (RHF + Zod)
    motion/            Reveal (apparition au scroll, reduced-motion)
  content/             contenu centralisé (site, services, méthode, outils, profils, projets)
  lib/                 seo, motion, validation (Zod), utils
public/brand/          visuels WASLE (logo, bannière, charte, services)
```

## Personnalisation rapide

- **Textes & données** : `src/content/*` (tout le contenu éditorial y est centralisé)
- **Couleurs & typo** : `tailwind.config.ts` + `src/app/globals.css`
- **Coordonnées / légal** : rechercher `[À COMPLÉTER]` dans les pages `mentions-legales` et `politique-confidentialite`, et compléter `src/content/site.ts` (e-mail, réseaux sociaux)

## Déploiement sur LWS

Le site est exporté en **statique** (`output: "export"`) : aucun serveur Node
n'est nécessaire, Apache suffit. Les formulaires sont traités par les scripts
PHP de `public/api/`.

```bash
npm run build      # génère le dossier out/
```

Puis envoyer **le contenu** de `out/` à la racine FTP de wasle-studio.com.
Procédure détaillée, réglages LWS et checklist : voir **[DEPLOIEMENT.md](DEPLOIEMENT.md)**.

## Accessibilité & performance

- Contrastes AA, focus visibles, navigation clavier, labels de formulaires
- Respect de `prefers-reduced-motion` (animations et parallax désactivés)
- Images optimisées via `next/image`, polices `display: swap`
- SEO : métadonnées + Open Graph par page, sitemap, robots

## Contenu — règles

Aucun faux client, faux témoignage, faux chiffre ou faux partenaire. Les réalisations affichées portent un statut explicite : _projet interne_, _concept_, _démonstration_ ou _réalisation client_.
