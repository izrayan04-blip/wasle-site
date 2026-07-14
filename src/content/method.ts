export type MethodStep = {
  num: string;
  title: string;
  text: string;
};

export const methodSteps: MethodStep[] = [
  { num: "01", title: "Débrief", text: "Comprendre le projet, les besoins, la cible et les objectifs." },
  { num: "02", title: "Direction", text: "Définir le message, la structure et la direction créative." },
  { num: "03", title: "Conception", text: "Créer les contenus, interfaces ou supports nécessaires." },
  { num: "04", title: "Validation", text: "Présenter le travail et centraliser les retours." },
  { num: "05", title: "Livraison", text: "Livrer les fichiers ou mettre la solution en ligne." },
  { num: "06", title: "Évolution", text: "Adapter, décliner et améliorer les éléments au fil des besoins." },
];
