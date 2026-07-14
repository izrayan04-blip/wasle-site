export type ProjectStatus = "Projet interne" | "Concept" | "Démonstration" | "Réalisation client";

export type Project = {
  title: string;
  description: string;
  status: ProjectStatus;
  image: string;
};

// Aucun faux client. Uniquement des éléments réels de la marque WASLE, statut explicite.
export const projects: Project[] = [
  {
    title: "Charte graphique WASLE",
    description: "Système d'identité complet : palette, typographies, langage graphique et applications.",
    status: "Projet interne",
    image: "/brand/charte.png",
  },
  {
    title: "Site WASLE",
    description: "Le site que vous consultez — conçu et développé en interne comme démonstration de savoir-faire.",
    status: "Projet interne",
    image: "/brand/banner.png",
  },
  {
    title: "Direction création de contenu",
    description: "Concept visuel pour la déclinaison de contenus sociaux multiformat.",
    status: "Concept",
    image: "/brand/service-contenu.png",
  },
  {
    title: "Concept site vitrine & landing",
    description: "Démonstration d'expérience web moderne, responsive et orientée conversion.",
    status: "Démonstration",
    image: "/brand/service-web.png",
  },
];
