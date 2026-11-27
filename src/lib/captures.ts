import manifest from "@/content/showroom-captures.json";

/** Une capture générée par `npm run captures` (voir scripts/capture-showroom.mjs). */
export type CaptureFile = { src: string; width: number; height: number };

export type CaptureSet = {
  /** Écran de téléphone (applications) ou petite vue mobile (sites). */
  mobile?: CaptureFile;
  /** Haut de page sur ordinateur. */
  desktop?: CaptureFile;
  /** Page complète, pour le défilement au survol. */
  full?: CaptureFile;
  capturedAt?: string;
};

const captures = (manifest as { captures: Record<string, CaptureSet> }).captures;

export function getCaptures(versionId: string): CaptureSet {
  return captures[versionId] ?? {};
}

/** Date courte en français (ex. « 26 nov. 2026 »). */
export function formatCaptureDate(iso?: string): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
}
