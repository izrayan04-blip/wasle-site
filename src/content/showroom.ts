/**
 * Réalisations & démos WASLE — source unique.
 *
 * Utilisé par le site ET par `scripts/capture-showroom.mjs` (Node l'importe
 * directement) : garder ce fichier sans import d'exécution, types seulement.
 *
 * Chaque « version » pointe vers une URL en ligne (Vercel, Netlify…). La
 * visionneuse l'affiche en direct : une mise à jour en ligne est visible
 * immédiatement. Les captures des cartes sont régénérées automatiquement
 * (GitHub Actions, chaque nuit).
 *
 * Statuts autorisés : voir `ProjectStatus`. Aucun chiffre ni client inventé.
 */
import type { ProjectStatus } from "./projects";

export type ShowroomCategoryId = "applications" | "sites-vitrines" | "e-commerce";

export type Viewport = "mobile" | "desktop";

export type FeatureIcon =
  | "calendar"
  | "dashboard"
  | "qr"
  | "bag"
  | "image"
  | "clock"
  | "card"
  | "activity"
  | "gem"
  | "coins"
  | "book";

export type LiveVersion = {
  /** Identifiant unique : nom des captures et lien direct `/realisations#demo-<id>`. */
  id: string;
  /** Libellé de l'onglet (ex. « Démo Wasle », nom du client). */
  label: string;
  url: string;
  status: ProjectStatus;
  /** `false` si le site refuse d'être affiché dans un autre site (X-Frame-Options / CSP). */
  embeddable: boolean;
  /** Vue par défaut dans la visionneuse et format de la capture principale. */
  view: Viewport;
  /** Réglages des captures automatiques (cartes) : pause en ms, mouvement réduit. */
  capture?: { delay?: number; reducedMotion?: boolean };
};

export type ShowroomItem = {
  slug: string;
  name: string;
  category: ShowroomCategoryId;
  /** Pour qui : affiché en surtitre. */
  audience: string;
  tagline: string;
  features: { icon: FeatureIcon; label: string }[];
  /** Couleur du halo (identité du projet), utilisée avec parcimonie. */
  accent: string;
  versions: LiveVersion[];
  /** Statut affiché quand aucune version n'est encore en ligne. */
  status?: ProjectStatus;
  inDevelopment?: boolean;
};

export const showroomCategories: { id: ShowroomCategoryId; label: string; title: string; intro: string }[] = [
  {
    id: "applications",
    label: "Applications",
    title: "Des applications prêtes pour votre établissement.",
    intro: "Réservation, commande, service à table : testez-les comme vos clients les utiliseront.",
  },
  {
    id: "sites-vitrines",
    label: "Sites vitrines",
    title: "Des sites vitrines clairs et crédibles.",
    intro: "Survolez un site pour le parcourir, ou ouvrez-le en direct.",
  },
  {
    id: "e-commerce",
    label: "E-commerce",
    title: "Des boutiques en ligne pensées pour vendre.",
    intro: "Catalogue, fiches produits et parcours d'achat.",
  },
];

export const showroom: ShowroomItem[] = [
  // ---------------------------------------------------------------- Applications
  {
    slug: "wasle-barber",
    name: "Wasle Barber",
    category: "applications",
    audience: "Barbers & salons de coiffure",
    tagline: "La réservation en quelques touches, et un espace gérant pour piloter le salon.",
    features: [
      { icon: "calendar", label: "Réservation en quelques touches" },
      { icon: "dashboard", label: "Espace gérant : agenda, clients, chiffres" },
      { icon: "qr", label: "Acomptes, fidélité et QR code vitrine" },
    ],
    accent: "#D4A64A",
    versions: [
      {
        id: "fadedbylo",
        label: "FadedbyLo",
        url: "https://fadedbylo.vercel.app",
        status: "Réalisation client",
        embeddable: true,
        view: "mobile",
        // Intro animée du site : on la saute pour une capture nette.
        capture: { reducedMotion: true },
      },
      {
        id: "barber-demo",
        label: "Démo + espace gérant",
        url: "https://web-rho-inky-23.vercel.app",
        status: "Démonstration",
        embeddable: true,
        view: "mobile",
      },
    ],
  },
  {
    slug: "commande-restaurant",
    name: "Commande en ligne",
    category: "applications",
    audience: "Restaurants & fast-food",
    tagline: "Vos clients commandent en livraison ou à emporter, directement depuis leur téléphone.",
    features: [
      { icon: "bag", label: "Livraison ou à emporter" },
      { icon: "image", label: "Carte en photos" },
      { icon: "clock", label: "Service ouvert ou fermé, en temps réel" },
    ],
    accent: "#FFC93C",
    versions: [
      {
        id: "crousty-house",
        label: "Crousty House",
        url: "https://croustyhouse-app.vercel.app",
        status: "Réalisation client",
        embeddable: true,
        view: "mobile",
      },
      {
        id: "night-burger",
        label: "Night Burger Club",
        url: "https://nightburgerclub.com",
        status: "Réalisation client",
        embeddable: true,
        view: "mobile",
        capture: { delay: 6000 },
      },
    ],
  },
  {
    slug: "wasle-no-waiter",
    name: "Wasle No Waiter",
    category: "applications",
    audience: "Bars, cafés & restaurants",
    tagline: "Un QR code par table : vos clients commandent et paient sans attendre le serveur.",
    features: [
      { icon: "qr", label: "Un QR code lié à chaque table" },
      { icon: "card", label: "Commande et paiement depuis le téléphone" },
      { icon: "activity", label: "Suivi en temps réel pour l'équipe" },
    ],
    accent: "#B8F05A",
    versions: [
      {
        id: "no-waiter",
        label: "Démo table 8",
        url: "https://no-waiter-demo.vercel.app/client?table=riviera-table-8",
        status: "Démonstration",
        embeddable: true,
        view: "mobile",
      },
    ],
  },
  {
    slug: "wasle-gemvalue",
    name: "Wasle GemValue",
    category: "applications",
    audience: "Pierres & métaux précieux",
    tagline: "Estimer une pierre précieuse, et savoir sur quoi repose l'estimation.",
    features: [
      { icon: "gem", label: "Estimation du saphir" },
      { icon: "coins", label: "Or et argent au cours du jour" },
      { icon: "book", label: "Guide de 9 matières" },
    ],
    accent: "#2F7BFF",
    versions: [
      {
        id: "gemvalue",
        label: "GemValue",
        url: "https://web-smoky-alpha-27.vercel.app",
        status: "Projet interne",
        embeddable: true,
        view: "mobile",
        // Pierre en 3D (WebGL) : on lui laisse le temps de s'afficher.
        capture: { delay: 4000 },
      },
    ],
  },
  {
    slug: "wasle-easy-dress-code",
    name: "Wasle Easy Dress Code",
    category: "applications",
    audience: "Style & garde-robe",
    tagline: "Une application pour s'habiller avec style.",
    features: [],
    accent: "#00E5FF",
    versions: [],
    status: "Projet interne",
    inDevelopment: true,
  },

  // -------------------------------------------------------------- Sites vitrines
  {
    slug: "reno-mix",
    name: "RENO-MIX",
    category: "sites-vitrines",
    audience: "Entreprise de rénovation",
    tagline: "Du gros œuvre aux finitions : services, avant / après et demande de devis.",
    features: [],
    accent: "#3B4FD8",
    versions: [
      {
        id: "reno-mix",
        label: "Site",
        url: "https://reno-mix.vercel.app",
        status: "Réalisation client",
        embeddable: true,
        view: "desktop",
        // Intro animée du site : on la saute pour capturer la page d'accueil.
        capture: { reducedMotion: true },
      },
    ],
  },
  {
    slug: "maison-villette",
    name: "Maison Villette",
    category: "sites-vitrines",
    audience: "Location meublée",
    tagline: "Trois chambres meublées à Marcinelle : la maison, les espaces et le contact.",
    features: [],
    accent: "#9DB8A0",
    versions: [
      {
        id: "maison-villette",
        label: "Site",
        url: "https://maison-villette-rust.vercel.app",
        status: "Réalisation client",
        embeddable: true,
        view: "desktop",
        capture: { delay: 10000 },
      },
    ],
  },
  {
    slug: "fiducia-consulting",
    name: "Fiducia Consulting",
    category: "sites-vitrines",
    audience: "Cabinet d'expertise comptable",
    tagline: "Cabinet fiduciaire à Bruxelles : services, méthode, FAQ et prise de rendez-vous.",
    features: [],
    accent: "#C08A4E",
    versions: [
      {
        id: "fiducia-consulting",
        label: "Site",
        url: "https://fiduciaconsulting.netlify.app",
        status: "Réalisation client",
        embeddable: true,
        view: "desktop",
      },
    ],
  },

  // ------------------------------------------------------------------ E-commerce
  {
    slug: "helmoto",
    name: "Helmoto",
    category: "e-commerce",
    audience: "Équipement moto",
    tagline: "Casques, vêtements et accessoires moto, avec suivi de colis.",
    features: [],
    accent: "#C9A46A",
    versions: [
      {
        id: "helmoto",
        label: "Boutique",
        url: "https://helmoto.eu",
        status: "Réalisation client",
        // Boutique Shopify : X-Frame-Options DENY, affichage intégré impossible.
        embeddable: false,
        view: "desktop",
      },
    ],
  },
  {
    slug: "4less",
    name: "4Less",
    category: "e-commerce",
    audience: "Abonnements numériques",
    tagline: "Abonnements et licences à prix réduits, avec calculateur d'économies.",
    features: [],
    accent: "#3B6BFF",
    versions: [
      {
        id: "4less",
        label: "Boutique",
        url: "https://4less.vercel.app",
        status: "Réalisation client",
        embeddable: true,
        view: "desktop",
        // L'intro de 4Less ne se joue pas en mouvement réduit : la capture montre la boutique.
        capture: { reducedMotion: true },
      },
    ],
  },
];

/** Toutes les versions en ligne, quel que soit le projet. */
export const allVersions = (): { item: ShowroomItem; version: LiveVersion }[] =>
  showroom.flatMap((item) => item.versions.map((version) => ({ item, version })));

export function hostOf(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}
