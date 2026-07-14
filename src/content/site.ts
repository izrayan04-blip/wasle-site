export const site = {
  name: "WASLE",
  slogan: "De l'idée à l'impact.",
  descriptor: "Digital Marketing Systems",
  essence: "Connected Intelligence. Measurable Impact.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://wasle-studio.vercel.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@domaine-a-definir.com",
  pitch:
    "Studio collectif de marketing digital, 100 % à distance. Nous réunissons stratégie, créativité et technologie pour construire une présence digitale claire, cohérente et professionnelle.",
} as const;

export const primaryCta = { label: "Parlons de votre projet", href: "/contact" };

export const nav = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Le studio", href: "/le-studio" },
  { label: "Recrutement", href: "/recrutement" },
  { label: "Contact", href: "/contact" },
] as const;

export const legalNav = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/politique-confidentialite" },
] as const;

export const socials = [
  // À COMPLÉTER : ajouter les liens réels quand disponibles.
  { label: "Instagram", href: "#", handle: "@wasle" },
  { label: "LinkedIn", href: "#", handle: "WASLE" },
  { label: "TikTok", href: "#", handle: "@wasle" },
] as const;
