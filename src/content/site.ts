export const site = {
  name: "WASLE",
  slogan: "De l'idée à l'impact.",
  descriptor: "Digital Marketing Systems",
  essence: "Connected Intelligence. Measurable Impact.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://wasle-studio.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@wasle-studio.com",
  pitch:
    "Studio collectif de marketing digital, 100 % à distance. Nous réunissons stratégie, créativité et technologie pour construire une présence digitale claire, cohérente et professionnelle.",
} as const;

export const primaryCta = { label: "Parlons de votre projet", href: "/contact" };

export const nav = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Store", href: "/store" },
  { label: "Le studio", href: "/le-studio" },
  { label: "Recrutement", href: "/recrutement" },
  { label: "Contact", href: "/contact" },
] as const;

export const legalNav = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/politique-confidentialite" },
] as const;

// À COMPLÉTER : renseigner l'URL réelle de chaque réseau.
// Tant que `href` vaut "#", le lien n'est pas affiché dans le pied de page
// (mieux vaut aucun lien qu'un lien mort).
const allSocials = [
  { label: "Instagram", href: "#", handle: "@wasle" },
  { label: "LinkedIn", href: "#", handle: "WASLE" },
  { label: "TikTok", href: "#", handle: "@wasle" },
] as const;

export const socials = allSocials.filter((s) => s.href !== "#");
