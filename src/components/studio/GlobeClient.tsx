"use client";

import dynamic from "next/dynamic";
import { studioLocations } from "@/content/studioLocations";

const InteractiveGlobe = dynamic(() => import("./InteractiveGlobe"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[min(62vw,600px)] min-h-[420px] w-full items-center justify-center rounded-lg glass">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-neon-cyan/20 border-t-neon-cyan" aria-hidden="true" />
      <span className="sr-only">Chargement du globe interactif…</span>
    </div>
  ),
});

export function GlobeClient() {
  return (
    <div>
      <InteractiveGlobe />
      {/* Alternative accessible : liste des localisations (lecteurs d'écran / sans WebGL) */}
      <ul className="sr-only">
        {studioLocations.map((l) => (
          <li key={l.id}>{l.region} — {l.cities} — {l.role}</li>
        ))}
      </ul>
    </div>
  );
}
