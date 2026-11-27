import type { CSSProperties } from "react";
import { MARK_NODES, MARK_STROKES } from "@/components/layout/Logo";
import { site } from "@/content/site";

/**
 * Intro d'accueil — « De l'idée à l'impact ».
 *
 * 1. L'idée : une étincelle s'allume au centre.
 * 2. La connexion : elle se divise en nœuds qui rejoignent leur place et se relient : le W se dessine.
 * 3. La construction : WASLE s'écrit, les trois barres du E se remplissent comme une jauge de lancement.
 * 4. L'impact : une onde part du logo et révèle le site.
 *
 * Rendu côté serveur et animé en CSS pur : l'animation démarre dès l'affichage,
 * sans attendre JavaScript. Elle n'est visible que si le script de <head>
 * (layout.tsx) a posé `data-intro="play"` : première visite de la session,
 * arrivée sur l'accueil, mouvement non réduit.
 */
export function IntroOverlay() {
  return (
    <div id="wasle-intro" className="wasle-intro">
      <div aria-hidden className="wasle-intro__grid" />
      <div aria-hidden className="wasle-intro__flash" />

      <div aria-hidden className="wasle-intro__stage">
        <div className="wasle-intro__mark-wrap">
          <span className="wasle-intro__ring" />
          <svg viewBox="0 0 64 56" className="wasle-intro__mark" fill="none">
            <defs>
              <filter id="wi-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {MARK_STROKES.map((s, i) => (
              <path
                key={s.d}
                d={s.d}
                pathLength={1}
                stroke={s.stroke}
                strokeOpacity={s.opacity}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`wi-stroke wi-stroke--${i}`}
              />
            ))}
            {MARK_NODES.map((n, i) => (
              <circle
                key={`${n.cx}-${n.cy}`}
                cx={n.cx}
                cy={n.cy}
                r={n.r}
                fill={n.fill}
                filter="url(#wi-glow)"
                className="wi-node"
                style={{ "--dx": `${32 - n.cx}px`, "--dy": `${28 - n.cy}px`, "--i": i } as CSSProperties}
              />
            ))}
            <circle cx="32" cy="28" r="3" fill="#00E5FF" filter="url(#wi-glow)" className="wi-spark" />
          </svg>
        </div>

        <div className="wasle-intro__word">
          {"WASL".split("").map((letter, i) => (
            <span key={letter} className="wi-letter" style={{ "--i": i } as CSSProperties}>
              {letter}
            </span>
          ))}
          <span className="wi-bars">
            <i />
            <i />
            <i />
          </span>
        </div>

        <p className="wasle-intro__slogan">{site.slogan}</p>
      </div>

      <button type="button" className="wasle-intro__skip" data-intro-skip>
        Passer l&apos;intro
      </button>
    </div>
  );
}
