"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { AuroraBackground } from "@/components/graphics/AuroraBackground";
import { GridBackground } from "@/components/graphics/GridBackground";
import { getCaptures } from "@/lib/captures";
import { EASE } from "@/lib/motion";
import { BrowserFrame, PhoneFrame, Shot } from "./Devices";

type Chip = { id: string; label: string; count: number };

/** Écrans mis en scène (captures à jour automatiquement). */
const STAGE = {
  browser: { id: "reno-mix", host: "reno-mix.vercel.app", label: "RENO-MIX" },
  phones: [
    { id: "fadedbylo", label: "FadedbyLo" },
    { id: "crousty-house", label: "Crousty House" },
  ],
} as const;

/**
 * En-tête de la page Réalisations : un poste de contrôle où les écrans
 * s'allument l'un après l'autre, reliés comme un réseau.
 */
export function ShowroomHero({ chips }: { chips: Chip[] }) {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    stageRef.current.style.setProperty("--px", x.toFixed(3));
    stageRef.current.style.setProperty("--py", y.toFixed(3));
  };
  const onLeave = () => {
    stageRef.current?.style.setProperty("--px", "0");
    stageRef.current?.style.setProperty("--py", "0");
  };

  const powerOn = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24, filter: "brightness(2.2) saturate(0)" },
          animate: { opacity: 1, y: 0, filter: "brightness(1) saturate(1)" },
          transition: { duration: 0.9, ease: EASE, delay: 0.35 + i * 0.22 },
        };

  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
      <AuroraBackground />
      <GridBackground />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <Kicker>Réalisations</Kicker>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-arctic-white sm:text-5xl">
              Nos réalisations, à tester <span className="text-gradient-blue">en direct</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
              Applications, sites vitrines et boutiques en ligne conçus par WASLE. Chaque démo est la version en
              ligne : vous voyez toujours la dernière mise à jour.
            </p>
            <nav aria-label="Catégories de réalisations" className="mt-8 flex flex-wrap gap-2.5">
              {chips.map((c) => (
                <Link
                  key={c.id}
                  href={`#${c.id}`}
                  className="group inline-flex items-center gap-2.5 rounded-pill border border-titanium bg-white/[0.02] px-4 py-2.5 text-sm text-arctic-white transition-colors hover:border-neon-cyan/60"
                >
                  {c.label}
                  <span className="rounded-pill bg-titanium/80 px-2 py-0.5 text-xs text-mist transition-colors group-hover:bg-neon-cyan/15 group-hover:text-neon-cyan">
                    {c.count}
                  </span>
                  <ArrowDown aria-hidden className="h-3.5 w-3.5 text-mist transition-transform group-hover:translate-y-0.5" />
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Poste de contrôle */}
          <div
            ref={stageRef}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            className="showroom-stage relative mx-auto aspect-[5/4] w-full max-w-[640px]"
            aria-hidden
          >
            <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full" fill="none" preserveAspectRatio="none">
              <path d="M38 36 L78 14 M38 36 L64 58 M78 14 L64 58" stroke="rgba(0,229,255,0.28)" strokeWidth="0.25" strokeDasharray="1 1.2" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="showroom-node left-[38%] top-[45%]" />
            <span className="showroom-node left-[78%] top-[17.5%]" />
            <span className="showroom-node left-[64%] top-[72.5%]" />

            <motion.div className="absolute left-0 top-[12%] w-[76%]" {...powerOn(0)}>
              <div className="showroom-depth [--depth:10px]">
                <BrowserFrame host={STAGE.browser.host}>
                  <Shot
                    file={getCaptures(STAGE.browser.id).desktop}
                    alt=""
                    sizes="(max-width: 1024px) 70vw, 480px"
                    priority
                    fallbackLabel={STAGE.browser.label}
                  />
                  {!reduce && <span className="showroom-scan" />}
                </BrowserFrame>
              </div>
            </motion.div>

            <motion.div className="absolute right-[1%] top-0 w-[25%]" {...powerOn(1)}>
              <div className="showroom-depth [--depth:22px]">
                <PhoneFrame>
                  <Shot file={getCaptures(STAGE.phones[0].id).mobile} alt="" sizes="160px" priority fallbackLabel={STAGE.phones[0].label} />
                </PhoneFrame>
              </div>
            </motion.div>

            <motion.div className="absolute right-[22%] top-[38%] w-[23%]" {...powerOn(2)}>
              <div className="showroom-depth [--depth:34px]">
                <PhoneFrame>
                  <Shot file={getCaptures(STAGE.phones[1].id).mobile} alt="" sizes="150px" fallbackLabel={STAGE.phones[1].label} />
                </PhoneFrame>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-[2%] left-[3%] rounded-md glass px-3 py-2 text-xs text-arctic-white"
              {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 1.3, duration: 0.6 } })}
            >
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-neon-cyan align-middle shadow-glow" />
              Démos en direct, toujours à jour
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
