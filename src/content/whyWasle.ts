import type { LucideIcon } from "lucide-react";
import {
  Users, Globe2, Target, Wrench, Sparkles, Workflow, Palette, Rocket,
} from "lucide-react";

export type Advantage = { icon: LucideIcon; title: string; text: string };

export const advantages: Advantage[] = [
  { icon: Users, title: "Équipe polyvalente", text: "Des profils créatifs et techniques complémentaires réunis autour de chaque mission." },
  { icon: Globe2, title: "100 % à distance", text: "Une organisation moderne, agile, sans structure lourde ni frais superflus." },
  { icon: Target, title: "Approche sur mesure", text: "Chaque projet est analysé avant d'être conçu. Pas de solution standardisée." },
  { icon: Wrench, title: "Maîtrise des outils", text: "Des outils créatifs et web sélectionnés selon les besoins réels du projet." },
  { icon: Sparkles, title: "IA raisonnée", text: "La technologie accélère la production ; chaque résultat reste contrôlé et personnalisé." },
  { icon: Workflow, title: "Processus clairs", text: "Un déroulé documenté, une validation par étapes, une communication centralisée." },
  { icon: Palette, title: "Cohérence de marque", text: "Des créations fidèles à votre identité, votre univers et vos objectifs." },
  { icon: Rocket, title: "Accompagnement complet", text: "De la réflexion stratégique jusqu'à la livraison et la mise en ligne." },
];
