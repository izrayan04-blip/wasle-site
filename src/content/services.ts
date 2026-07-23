export type Service = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  promise: string;
  deliverablesLabel: string;
  offerings: string[];
  platforms?: string[];
  process: string[];
  cta: { label: string; href: string };
  image: string;
};

export const services: Service[] = [
  {
    id: "sites-landing-pages",
    eyebrow: "Service phare · 01",
    title: "Sites vitrines & landing pages",
    intro:
      "WASLE crée des expériences web modernes, lisibles et adaptées aux objectifs du projet.",
    promise:
      "Une présence digitale claire, moderne et performante pour présenter votre activité, valoriser votre offre et faciliter le passage à l'action.",
    deliverablesLabel: "Prestations possibles",
    offerings: [
      "Site vitrine", "Landing page", "Page de lancement", "Page de présentation d'une offre",
      "Portfolio", "Page d'inscription", "Formulaire de contact", "Demande de devis",
      "Intégration mobile", "Structure UX/UI", "Webdesign", "Intégration web",
      "SEO de base", "Connexion du nom de domaine", "Mise en ligne", "Maintenance simple",
    ],
    process: [
      "Débrief stratégique", "Définition des objectifs", "Création de l'arborescence", "Wireframe",
      "Direction artistique", "Webdesign", "Intégration", "Tests responsive", "Validation", "Mise en ligne",
    ],
    cta: { label: "Parlons de votre site", href: "/contact?service=site" },
    image: "/brand/service-web.png",
  },
  {
    id: "creation-de-contenu",
    eyebrow: "Service 02",
    title: "Création de contenu pour les réseaux sociaux",
    intro:
      "WASLE conçoit des contenus digitaux adaptés à l'identité, au public et aux objectifs de chaque marque.",
    promise:
      "Des contenus pensés pour capter l'attention, renforcer votre image et soutenir vos objectifs de visibilité, d'engagement et de conversion.",
    deliverablesLabel: "Prestations possibles",
    offerings: [
      "Publications", "Carrousels", "Stories", "Visuels publicitaires", "Vidéos courtes",
      "Reels", "TikTok", "Shorts", "Montage", "Sous-titrage", "Création de hooks",
      "Déclinaison multiformat", "Supports Canva réutilisables", "Bannières", "Miniatures",
      "Présentation de produits ou services",
    ],
    platforms: ["Facebook", "Facebook Ads", "Instagram", "TikTok", "Snapchat Ads", "LinkedIn", "YouTube Shorts"],
    process: [
      "Débrief du projet", "Analyse de la marque et du public", "Définition de la direction créative",
      "Conception des contenus", "Validation", "Corrections", "Livraison dans les formats adaptés",
    ],
    cta: { label: "Parlons de votre contenu", href: "/contact?service=contenu" },
    image: "/brand/service-contenu.png",
  },
];
