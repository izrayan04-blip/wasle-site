/**
 * Contenu du tunnel de conversion et du process de la page Services.
 *
 * ⚠️ Chiffres : conformément à CLAUDE.md, aucun chiffre n'est inventé.
 * Le champ `value` reste `null` tant que le client n'a pas fourni de données réelles.
 * Quand un `value` est `null`, l'interface n'affiche AUCUN chiffre (seulement le libellé
 * et la description). Il suffira de renseigner les vraies valeurs ci-dessous pour les afficher.
 */

export type FunnelStage = {
  key: string;
  /** Libellé de l'étape (ex. "Visite"). */
  label: string;
  /** Sous-titre court (ex. "Attirer l'attention"). */
  caption: string;
  /** Description d'une phrase de ce que WASLE met en place à cette étape. */
  text: string;
  /** Icône lucide-react (nom du composant). */
  icon: "Eye" | "Sparkles" | "ShieldCheck" | "Target";
  /**
   * Valeur réelle à afficher (ex. "12,4K" ou "3,6 %"). `null` = rien d'affiché.
   * TODO client : remplacer par les chiffres réels avant mise en avant publique.
   */
  value: string | null;
};

export const funnelStages: FunnelStage[] = [
  {
    key: "visite",
    label: "Visite",
    caption: "Attirer l'attention",
    text: "Des contenus et des pages pensés pour capter le bon public dès le premier regard.",
    icon: "Eye",
    value: null,
  },
  {
    key: "interet",
    label: "Intérêt",
    caption: "Engager & informer",
    text: "Un message clair qui explique votre offre et donne envie d'en savoir plus.",
    icon: "Sparkles",
    value: null,
  },
  {
    key: "consideration",
    label: "Considération",
    caption: "Rassurer & convaincre",
    text: "Des preuves, une structure lisible et une expérience fluide qui installent la confiance.",
    icon: "ShieldCheck",
    value: null,
  },
  {
    key: "conversion",
    label: "Conversion",
    caption: "Transformer en client",
    text: "Des appels à l'action nets qui guident le visiteur vers le contact ou la demande.",
    icon: "Target",
    value: null,
  },
];

export type ProcessStep = {
  num: string;
  title: string;
  caption: string;
  icon: "Compass" | "Route" | "PenTool" | "Code2" | "Rocket";
};

export const serviceProcess: ProcessStep[] = [
  { num: "01", title: "Découverte", caption: "Objectifs & cibles", icon: "Compass" },
  { num: "02", title: "Stratégie", caption: "Parcours & messaging", icon: "Route" },
  { num: "03", title: "Design & contenu", caption: "UX/UI & contenus", icon: "PenTool" },
  { num: "04", title: "Développement", caption: "Rapide & sécurisé", icon: "Code2" },
  { num: "05", title: "Lancement", caption: "Mesure & optimisation", icon: "Rocket" },
];
