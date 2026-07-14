export type RecruitmentProfileId = "strategist" | "creative" | "maker" | "connector";

export type RecruitmentProfile = {
  id: RecruitmentProfileId;
  code: string;
  label: string;
  shortSignature: string;
  description: string;
  identification: string;
  roles: string[];
  qualities: string[];
  avatarSrc: string;
  avatarAlt: string;
  accent: string;
};

// Familles de compétences (pas de personnes réelles, pas de postes garantis).
export const recruitmentProfiles: RecruitmentProfile[] = [
  {
    id: "strategist",
    code: "PROFIL 01",
    label: "STRATÈGE",
    shortSignature: "Vous structurez les idées, clarifiez les priorités et transformez les objectifs en plan d'action.",
    description: "Le profil Stratège comprend le projet dans son ensemble. Il analyse les besoins, organise les ressources, définit les priorités et veille à ce que les décisions restent cohérentes avec les objectifs du client.",
    identification: "Vous aimez donner une direction, relier les enjeux et faire avancer les projets avec méthode.",
    roles: ["Stratège marketing digital", "Chef de projet digital", "Coordinateur / coordinatrice de projets", "Content strategist", "Copywriter stratégique", "Responsable acquisition ou performance", "Account strategist"],
    qualities: ["Vision globale", "Organisation", "Esprit analytique", "Capacité à prioriser", "Communication claire", "Autonomie", "Respect des délais"],
    avatarSrc: "/recruitment/strategist.png",
    avatarAlt: "Illustration du profil Stratège — famille de compétences, personnage stylisé",
    accent: "#00B6FF",
  },
  {
    id: "creative",
    code: "PROFIL 02",
    label: "CRÉATIF",
    shortSignature: "Vous transformez les idées en univers visuels, narratifs et émotionnels.",
    description: "Le profil Créatif donne une identité aux projets. Il imagine les concepts, construit les univers graphiques, développe les messages et veille à la cohérence de chaque point de contact.",
    identification: "Vous aimez imaginer, raconter et donner une forme mémorable aux idées.",
    roles: ["Directeur / directrice artistique", "Créateur / créatrice de contenu", "Brand designer", "Graphiste digital", "Social media designer", "Motion designer", "UI designer", "Copywriter créatif"],
    qualities: ["Sens esthétique", "Culture visuelle", "Capacité à raconter", "Maîtrise de la composition", "Curiosité", "Exigence dans les détails", "Codes de marque"],
    avatarSrc: "/recruitment/creative.png",
    avatarAlt: "Illustration du profil Créatif — famille de compétences, personnage stylisé",
    accent: "#00E5FF",
  },
  {
    id: "maker",
    code: "PROFIL 03",
    label: "MAKER",
    shortSignature: "Vous construisez, montez, intégrez et rendez les idées réellement utilisables.",
    description: "Le profil Maker transforme les concepts en livrables concrets. Il assemble les éléments, résout les problèmes techniques, teste les solutions et pousse la qualité jusqu'à la livraison.",
    identification: "Vous aimez passer du concept au concret et voir un projet prendre vie entre vos mains.",
    roles: ["Monteur / monteuse vidéo", "Web designer", "Développeur / développeuse web", "Intégrateur / intégratrice front-end", "No-code builder", "UX/UI designer orienté production", "Automation builder", "Technical creative"],
    qualities: ["Sens pratique", "Maîtrise technique", "Autonomie", "Rigueur", "Goût du test", "Capacité à résoudre", "Attention à la qualité finale"],
    avatarSrc: "/recruitment/maker.png",
    avatarAlt: "Illustration du profil Maker — famille de compétences, personnage stylisé",
    accent: "#2AC4FF",
  },
  {
    id: "connector",
    code: "PROFIL 04",
    label: "CONNECTEUR",
    shortSignature: "Vous créez du lien, comprenez les besoins et facilitez la collaboration.",
    description: "Le profil Connecteur veille à la qualité des relations. Il écoute, reformule, accompagne, fluidifie les échanges et aide les talents comme les clients à travailler dans de bonnes conditions.",
    identification: "Vous aimez relier les personnes, fluidifier les échanges et faire circuler les bonnes informations.",
    roles: ["Account manager", "Responsable relation client", "Community manager", "Customer success", "Coordinateur / coordinatrice de production", "Talent scout", "Responsable partenariats", "Support projet"],
    qualities: ["Écoute", "Empathie professionnelle", "Communication", "Sens du service", "Diplomatie", "Anticipation", "Aisance à distance"],
    avatarSrc: "/recruitment/connector.png",
    avatarAlt: "Illustration du profil Connecteur — famille de compétences, personnage stylisé",
    accent: "#4FD4FF",
  },
];
