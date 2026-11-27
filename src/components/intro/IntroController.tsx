"use client";

import { useEffect } from "react";

const STORAGE_KEY = "wasle-intro";
/** Filet de sécurité si l'API d'animations n'est pas disponible (ms). */
const FALLBACK_MS = 4200;

/**
 * Pilote l'intro rendue par <IntroOverlay> : la marque comme vue pour la
 * session, bloque le défilement pendant qu'elle joue, permet de la passer
 * (bouton, clic, Échap, Entrée, Espace) et libère la page à la fin.
 */
export function IntroController() {
  useEffect(() => {
    const root = document.documentElement;
    const overlay = document.getElementById("wasle-intro");
    if (root.dataset.intro !== "play" || !overlay) return;

    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* navigation privée : l'intro rejouera, sans conséquence */
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let finished = false;
    let skipTimer = 0;
    let fallback = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(fallback);
      window.clearTimeout(skipTimer);
      root.removeAttribute("data-intro");
      document.body.style.overflow = prevOverflow;
    };

    const skip = () => {
      if (finished || overlay.classList.contains("is-skipping")) return;
      overlay.classList.add("is-skipping");
      skipTimer = window.setTimeout(finish, 340);
    };

    // Fin naturelle : l'animation de sortie de l'overlay (wi-out) se termine,
    // même si JavaScript arrive après coup (la promesse est alors déjà résolue).
    const exit = overlay
      .getAnimations?.()
      .find((a) => (a as CSSAnimation).animationName === "wi-out");
    exit?.finished.then(finish).catch(() => {});
    fallback = window.setTimeout(finish, FALLBACK_MS);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") skip();
    };
    overlay.addEventListener("click", skip);
    window.addEventListener("keydown", onKey);

    return () => {
      overlay.removeEventListener("click", skip);
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(fallback);
      window.clearTimeout(skipTimer);
      document.body.style.overflow = prevOverflow;
      // Démontage réel (pas le double montage du mode strict) : on libère la page.
      window.setTimeout(() => {
        if (!document.getElementById("wasle-intro")) root.removeAttribute("data-intro");
      }, 0);
    };
  }, []);

  return null;
}
