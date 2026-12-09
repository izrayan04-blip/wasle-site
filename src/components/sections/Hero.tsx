"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import { AuroraBackground } from "@/components/graphics/AuroraBackground";
import { GridBackground } from "@/components/graphics/GridBackground";
import { TechFrame } from "@/components/graphics/TechFrame";
import { BrowserFrame, PhoneFrame, Shot } from "@/components/showroom/Devices";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { site, primaryCta } from "@/content/site";
import { getCaptures } from "@/lib/captures";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Screen = {
  id: string;
  label: string;
  /** Hôte affiché dans la barre d'adresse : présent = écran d'ordinateur. */
  host?: string;
  /** Position et largeur dans la scène (en % de l'en-tête). */
  pos: string;
  /** Amplitude de la parallaxe (px) : plus c'est grand, plus l'écran semble proche. */
  depth: number;
  tilt: number;
  /** Point d'arrivée de la ligne lumineuse (en % de la scène). */
  anchor: [number, number];
  /** Écrans secondaires : seulement sur grand écran, pour ne jamais gêner le texte. */
  wide?: boolean;
};

/** Vrais projets en orbite autour du titre (captures mises à jour chaque nuit). */
const SCREENS: Screen[] = [
  { id: "reno-mix", label: "RENO-MIX", host: "reno-mix.vercel.app", pos: "left-[-5%] top-[17%] w-[23%]", depth: 14, tilt: 14, anchor: [17, 31] },
  { id: "fadedbylo", label: "FadedbyLo", pos: "left-[5%] top-[55%] w-[10%]", depth: 28, tilt: 8, anchor: [13, 58] },
  { id: "gemvalue", label: "GemValue", pos: "left-[19%] top-[65%] w-[7%]", depth: 42, tilt: 4, anchor: [22, 68], wide: true },
  { id: "maison-villette", label: "Maison Villette", host: "maison-villette-rust.vercel.app", pos: "right-[-5%] top-[14%] w-[23%]", depth: 14, tilt: -14, anchor: [83, 28] },
  { id: "night-burger", label: "Night Burger Club", pos: "right-[5%] top-[53%] w-[10%]", depth: 28, tilt: -8, anchor: [87, 56] },
  { id: "crousty-house", label: "Crousty House", pos: "right-[19%] top-[64%] w-[7%]", depth: 42, tilt: -4, anchor: [78, 67], wide: true },
];

/** Version mobile : un éventail de trois applications sous les boutons. */
const FAN = [
  { id: "fadedbylo", label: "FadedbyLo", pos: "left-[1%] top-[12%] -rotate-[9deg]" },
  { id: "night-burger", label: "Night Burger Club", pos: "right-[1%] top-[12%] rotate-[9deg]" },
  { id: "crousty-house", label: "Crousty House", pos: "left-1/2 top-0 z-10 -translate-x-1/2" },
] as const;

const CENTER: [number, number] = [50, 47];

export function Hero() {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [film, setFilm] = useState(false);

  useEffect(() => {
    if (!film) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFilm(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [film]);

  // Parallaxe à la souris : chaque écran bouge selon sa profondeur (variables CSS, sans re-rendu).
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    stageRef.current.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    stageRef.current.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const onLeave = () => {
    stageRef.current?.style.setProperty("--px", "0");
    stageRef.current?.style.setProperty("--py", "0");
  };

  // Texte animé en CSS : visible dès le premier affichage, sans attendre le JavaScript.
  const rise = (delay: number) => ({ className: "hero-rise", style: { animationDelay: `${delay}s` } });

  const powerOn = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, scale: 0.92, filter: "brightness(2.4) saturate(0)" },
          animate: { opacity: 1, scale: 1, filter: "brightness(1) saturate(1)" },
          transition: { duration: 1, ease: EASE, delay: 0.45 + i * 0.14 },
        };

  return (
    <section
      ref={stageRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="showroom-stage relative overflow-hidden pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-16 lg:pt-28"
    >
      <AuroraBackground />
      <GridBackground />
      {/* « L'idée » : un point de lumière au centre, d'où partent les connexions. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[47%] h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,182,255,0.22),transparent_62%)]"
      />

      {/* Constellation (ordinateur) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <motion.svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_34%_30%_at_50%_47%,transparent_55%,black_100%)]"
          fill="none"
          {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.4, delay: 1 } })}
        >
          {SCREENS.map((s) => (
            <path
              key={s.id}
              className={s.wide ? "hidden xl:block" : undefined}
              d={`M${CENTER[0]} ${CENTER[1]} Q ${(CENTER[0] + s.anchor[0]) / 2} ${Math.min(CENTER[1], s.anchor[1]) - 6} ${s.anchor[0]} ${s.anchor[1]}`}
              stroke="rgba(0,229,255,0.38)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </motion.svg>

        {SCREENS.map((s, i) => (
          <motion.div key={s.id} className={cn("absolute", s.pos, s.wide && "hidden xl:block")} {...powerOn(i)}>
            <div className="showroom-depth" style={{ "--depth": `${s.depth}px` } as React.CSSProperties}>
              <div style={{ transform: `perspective(1100px) rotateY(${s.tilt}deg)` }}>
                {s.host ? (
                  <BrowserFrame host={s.host}>
                    <Shot file={getCaptures(s.id).desktop} alt="" sizes="24vw" fallbackLabel={s.label} />
                  </BrowserFrame>
                ) : (
                  <PhoneFrame>
                    <Shot file={getCaptures(s.id).mobile} alt="" sizes="10vw" fallbackLabel={s.label} />
                  </PhoneFrame>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Nœuds de connexion, au-dessus des écrans */}
        {SCREENS.map((s) => (
          <span
            key={s.id}
            className={cn("showroom-node", s.wide && "hidden xl:block")}
            style={{ left: `${s.anchor[0]}%`, top: `${s.anchor[1]}%` }}
          />
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-container px-4 text-center sm:px-6 lg:px-8">
        <div {...rise(0)}>
          <Kicker>{site.descriptor}</Kicker>
        </div>

        <h1 className="mt-6 font-display font-bold leading-[1.02] tracking-tight text-arctic-white text-[clamp(2.05rem,9.2vw,4rem)] lg:text-[clamp(3.4rem,5.8vw,5.6rem)]">
          <span className="block hero-rise" style={{ animationDelay: "0.1s" }}>
            De l&apos;idée
          </span>
          <span className="block hero-rise" style={{ animationDelay: "0.22s" }}>
            à <span className="text-gradient-blue">l&apos;impact</span>.
          </span>
        </h1>

        <p className="hero-rise mx-auto mt-6 max-w-md text-base text-mist sm:text-lg" style={{ animationDelay: "0.36s" }}>
          Création de contenu, sites vitrines et landing pages.
        </p>

        <div
          className="hero-rise mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          style={{ animationDelay: "0.48s" }}
        >
          <Button href={primaryCta.href} size="lg">
            {primaryCta.label} <ArrowUpRight className="h-5 w-5" />
          </Button>
          <Button href="/realisations" variant="secondary" size="lg">
            Voir nos réalisations <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="hero-rise mt-7 flex justify-center" style={{ animationDelay: "0.6s" }}>
          <button
            type="button"
            onClick={() => setFilm(true)}
            className="group inline-flex min-h-11 items-center gap-3 rounded-pill px-2 text-sm text-mist transition-colors hover:text-arctic-white"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full border border-neon-cyan/50 bg-neon-cyan/10 text-neon-cyan shadow-glow transition-transform group-hover:scale-110">
              <Play aria-hidden className="ml-0.5 h-4 w-4 fill-current" />
            </span>
            Voir le film
          </button>
        </div>

        {/* Éventail (mobile et tablette) */}
        <div
          aria-hidden
          className="relative mx-auto mt-14 h-[23rem] w-full max-w-[26rem] [mask-image:linear-gradient(to_bottom,black_62%,transparent)] lg:hidden"
        >
          {FAN.map((s, i) => (
            // Position et rotation sur le conteneur : l'animation d'entrée écrit son propre `transform`.
            <div key={s.id} className={cn("absolute w-[41%]", s.pos)}>
              <motion.div {...powerOn(i)}>
                <PhoneFrame>
                  <Shot file={getCaptures(s.id).mobile} alt="" sizes="170px" fallbackLabel={s.label} />
                </PhoneFrame>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Film de marque : chargé seulement à la demande. */}
      <AnimatePresence>
        {film && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-midnight/90 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setFilm(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Film de marque WASLE"
          >
            <div className={cn("relative w-full max-w-5xl", !reduce && "glitch-in")} onClick={(e) => e.stopPropagation()}>
              <TechFrame>
                <div className="relative aspect-video w-full overflow-hidden rounded-md bg-black">
                  <video className="h-full w-full" src="/video/wasle-brand-film.mp4" autoPlay muted loop playsInline controls />
                  {!reduce && <span aria-hidden className="glitch-scanlines pointer-events-none absolute inset-0" />}
                </div>
              </TechFrame>
              <button
                type="button"
                autoFocus
                onClick={() => setFilm(false)}
                aria-label="Fermer le film"
                className="absolute -right-3 -top-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-titanium bg-midnight text-arctic-white transition-colors hover:border-neon-cyan hover:text-neon-cyan"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
