export type MethodStep = {
  num: string;
  title: string;
  text: string;
  image: string;
};

export const methodSteps: MethodStep[] = [
  { num: "01", title: "Débrief", text: "Comprendre le projet, les besoins, la cible et les objectifs.", image: "/method/step-1.png" },
  { num: "02", title: "Direction", text: "Définir le message, la structure et la direction créative.", image: "/method/step-2.png" },
  { num: "03", title: "Conception", text: "Créer les contenus, interfaces ou supports nécessaires.", image: "/method/step-3.png" },
  { num: "04", title: "Validation", text: "Présenter le travail et centraliser les retours.", image: "/method/step-4.png" },
  { num: "05", title: "Livraison", text: "Livrer les fichiers ou mettre la solution en ligne.", image: "/method/step-5.png" },
  { num: "06", title: "Évolution", text: "Adapter, décliner et améliorer les éléments au fil des besoins.", image: "/method/step-6.png" },
];
