export type StudioLocation = {
  id: string;
  region: string;
  cities: string;
  role: string;
  latitude: number;
  longitude: number;
};

// Aucune adresse précise, aucun effectif inventé. Localisations approximatives (§ brief).
export const studioLocations: StudioLocation[] = [
  { id: "na", region: "AMÉRIQUE DU NORD", cities: "Montréal, Canada", role: "Content Design", latitude: 45.5, longitude: -73.57 },
  { id: "eu", region: "EUROPE", cities: "Bruxelles, Belgique • Lyon, France", role: "Direction créative", latitude: 50.85, longitude: 4.35 },
  { id: "mg", region: "MAGHREB", cities: "Algérie • Tunisie • Maroc", role: "Web Design", latitude: 32.5, longitude: 3.0 },
  { id: "af", region: "AFRIQUE", cities: "Abidjan, Côte d'Ivoire", role: "Production digitale", latitude: 5.35, longitude: -4.02 },
  { id: "as", region: "ASIE", cities: "Chine", role: "Support technique", latitude: 35.0, longitude: 105.0 },
  { id: "md", region: "MADAGASCAR", cities: "Antananarivo, Madagascar", role: "UI/UX Design", latitude: -18.88, longitude: 47.51 },
];

// Réseau de connexions (hub Europe), pas de sur-connexion.
export const studioConnections: [string, string][] = [
  ["eu", "mg"], ["eu", "na"], ["eu", "af"], ["mg", "md"], ["eu", "as"], ["af", "md"],
];

// Parcours automatique du globe : recentrage longitude + latitude + zoom, avec pauses.
export const globeTour = [
  { id: "na", dwell: 0, focus: false },
  { id: "mg", dwell: 2000, focus: true },
  { id: "as", dwell: 0, focus: false },
  { id: "md", dwell: 700, focus: true },
];
