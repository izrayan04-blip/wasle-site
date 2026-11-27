/**
 * Wasle Store — projets déjà construits et mis en ligne par WASLE, disponibles à la reprise.
 *
 * Importé aussi par `scripts/capture-showroom.mjs` : pas d'import d'exécution.
 * Prix : uniquement « sur demande » tant qu'aucun prix n'a été validé.
 * Ne rien affirmer qui ne soit vérifiable sur le projet en ligne.
 */
import type { LiveVersion } from "./showroom";

export type StoreIcon = "globe" | "download" | "server" | "message";

export type StoreItem = {
  slug: string;
  name: string;
  kind: string;
  tagline: string;
  includes: { icon: StoreIcon; label: string; detail: string }[];
  price: { mode: "sur-demande" } | { mode: "fixe"; label: string };
  /** Site en ligne du projet (capture + démo live). */
  version: LiveVersion;
  accent: string;
};

export const storeItems: StoreItem[] = [
  {
    slug: "minecraft-warfare",
    name: "Minecraft Warfare",
    kind: "Serveur de jeu",
    tagline: "Un serveur Minecraft FPS moddé, livré avec son site, son launcher et son Discord.",
    includes: [
      {
        icon: "globe",
        label: "Site web complet",
        detail: "Battle pass, classements, boutique, escouades et progression.",
      },
      {
        icon: "download",
        label: "Launcher en un clic",
        detail: "Installe Java, Forge et les mods, puis rejoint le serveur. Windows et macOS.",
      },
      {
        icon: "server",
        label: "Serveur moddé",
        detail: "Multijoueur, Zombies, DMZ, raids et camp d'entraînement.",
      },
      {
        icon: "message",
        label: "Serveur Discord",
        detail: "L'espace communautaire du projet.",
      },
    ],
    price: { mode: "sur-demande" },
    version: {
      id: "minecraft-warfare",
      label: "Site",
      url: "https://minecraft-warfare.vercel.app",
      status: "Projet interne",
      embeddable: true,
      view: "desktop",
    },
    accent: "#E5262D",
  },
];
