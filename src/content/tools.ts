export type ToolGroup = { category: string; items: string[] };

export const toolGroups: ToolGroup[] = [
  { category: "Création", items: ["Canva", "CapCut", "Figma"] },
  { category: "Web", items: ["Webflow", "WordPress", "Framer", "HTML", "CSS", "JavaScript"] },
  { category: "Intelligence artificielle", items: ["Claude", "Outils d'IA créative", "Assistance production & dev"] },
  { category: "Organisation", items: ["Notion", "Google Drive", "GitHub", "Gestion de projet"] },
];

// Ruban défilant (marquee) — outils & plateformes, jamais de logos clients.
export const marqueeTools: string[] = [
  "Canva", "CapCut", "Figma", "Webflow", "WordPress", "Framer",
  "HTML", "CSS", "JavaScript", "Claude", "Notion", "GitHub", "Google Drive",
];
