"use client";

import type React from "react";
import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent, useTransform, useReducedMotion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { GridBackground } from "@/components/graphics/GridBackground";
import { Sparkles } from "@/components/graphics/Sparkles";
import { methodSteps } from "@/content/method";
import { EASE } from "@/lib/motion";

export function MethodPinned() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onTilt = (e: React.MouseEvent) => {
    if (reduce || !tiltRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tiltRef.current.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
  };
  const onTiltLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
  };

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(methodSteps.length - 1, Math.floor(v * methodSteps.length));
    setActive(idx < 0 ? 0 : idx);
  });

  // Static fallback (reduced motion / no-JS-friendly layout)
  if (reduce) {
    return (
      <section className="relative bg-deep-navy py-24">
        <GridBackground fine />
        <Container className="relative">
          <Kicker>Méthode</Kicker>
          <h2 className="mt-5 font-display text-3xl font-bold text-arctic-white sm:text-4xl">
            Une méthode claire, de l&apos;idée à l&apos;<span className="text-gradient-blue">impact</span>.
          </h2>
          <ol className="mt-12 space-y-8 border-l border-titanium pl-8">
            {methodSteps.map((s) => (
              <li key={s.num} className="relative">
                <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-neon-cyan bg-midnight text-[0.6rem] text-neon-cyan">
                  {s.num}
                </span>
                <h3 className="font-display text-lg text-arctic-white">{s.title}</h3>
                <p className="mt-1 max-w-xl text-mist">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative bg-deep-navy" style={{ height: `${methodSteps.length * 90}vh` }}>
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden py-20">
        <GridBackground fine />
        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-[0.62fr_1.38fr]">
            {/* Left : heading + step index list */}
            <div>
              <Kicker>Méthode</Kicker>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-arctic-white sm:text-4xl">
                Une méthode claire, de l&apos;idée à l&apos;<span className="text-gradient-blue">impact</span>.
              </h2>

              <div className="mt-10 flex gap-5">
                {/* progress rail */}
                <div className="relative w-px flex-none bg-titanium">
                  <motion.div
                    style={{ height: lineHeight }}
                    className="absolute left-0 top-0 w-px bg-gradient-to-b from-electric-blue to-neon-cyan"
                  />
                </div>
                <ol className="space-y-4">
                  {methodSteps.map((s, i) => (
                    <li key={s.num}>
                      <button
                        type="button"
                        className="group flex items-center gap-3 text-left"
                        aria-current={i === active}
                      >
                        <span
                          className={`font-display text-xs transition-colors ${
                            i === active ? "text-neon-cyan" : "text-graphite"
                          }`}
                        >
                          {s.num}
                        </span>
                        <span
                          className={`font-display text-lg tracking-wide transition-all duration-300 ${
                            i === active
                              ? "text-arctic-white [text-shadow:0_0_14px_rgba(0,229,255,0.55)]"
                              : "text-graphite group-hover:text-mist"
                          }`}
                        >
                          {s.title}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Right : active step detail panel */}
            <div className="relative flex items-center">
              <div className="hud-corners relative w-full overflow-hidden rounded-lg glass-strong p-8 shadow-card sm:p-10">
                {/* particules pétillantes */}
                <Sparkles count={44} />
                <div className="relative grid items-center gap-5 sm:grid-cols-[0.66fr_1.34fr]">
                  {/* texte */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`t-${active}`}
                      initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <span className="relative inline-block font-display text-5xl font-bold text-gradient-blue sm:text-6xl">
                        {methodSteps[active].num}
                        <span aria-hidden className="pointer-events-none absolute -inset-3 -z-10 rounded-full bg-electric-blue/20 blur-xl" />
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-bold text-arctic-white sm:text-3xl">
                        {methodSteps[active].title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-mist">
                        {methodSteps[active].text}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* illustration (agrandie + effets) */}
                  <div
                    className="relative aspect-[635/486] w-full"
                    onMouseMove={onTilt}
                    onMouseLeave={onTiltLeave}
                  >
                    {/* aura pulsée */}
                    <motion.div
                      aria-hidden
                      className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-[radial-gradient(circle,rgba(0,182,255,0.28),transparent_65%)] blur-2xl"
                      animate={reduce ? {} : { opacity: [0.45, 0.8, 0.45], scale: [0.95, 1.08, 0.95] }}
                      transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
                    />
                    {/* anneaux HUD en rotation */}
                    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-40" style={reduce ? undefined : { animation: "rec-spin 38s linear infinite" }}>
                      <svg viewBox="0 0 200 200" className="h-full w-full">
                        <circle cx="100" cy="100" r="92" fill="none" stroke="rgba(0,229,255,0.22)" strokeWidth="0.5" strokeDasharray="3 8" />
                        <circle cx="100" cy="100" r="66" fill="none" stroke="rgba(0,182,255,0.28)" strokeWidth="0.5" />
                        <circle cx="100" cy="8" r="2" fill="#00E5FF" />
                        <circle cx="100" cy="166" r="1.6" fill="#00B6FF" />
                      </svg>
                    </div>

                    {/* wrapper parallaxe (souris) */}
                    <div ref={tiltRef} className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform">
                      {/* flottement continu */}
                      <div className={reduce ? "absolute inset-0" : "absolute inset-0 animate-float"}>
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`img-${active}`}
                            initial={{ opacity: 0, scale: 0.92, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 1.04, y: -12 }}
                            transition={{ duration: 0.5, ease: EASE }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={methodSteps[active].image}
                              alt={`Illustration de l'étape ${methodSteps[active].num} — ${methodSteps[active].title}`}
                              fill
                              sizes="(max-width: 1024px) 90vw, 46vw"
                              className="object-contain drop-shadow-[0_0_34px_rgba(0,182,255,0.35)]"
                              priority={active === 0}
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative mt-8 flex gap-1.5">
                  {methodSteps.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        i <= active ? "bg-neon-cyan shadow-[0_0_10px_rgba(0,229,255,0.7)]" : "bg-titanium"
                      }`}
                    />
                  ))}
                </div>

                {/* Balayage continu sur tout le cadre */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-2/5"
                  style={{
                    background: "linear-gradient(to bottom, transparent, rgba(0,229,255,0.10) 45%, rgba(0,229,255,0.16) 50%, rgba(0,229,255,0.10) 55%, transparent)",
                    animation: "method-scan 5.5s linear infinite",
                  }}
                />
                {/* Balayage renforcé au changement d'étape */}
                <AnimatePresence>
                  <motion.div
                    key={`scan-${active}`}
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-transparent via-neon-cyan/35 to-transparent"
                    initial={{ y: "-120%", opacity: 0 }}
                    animate={{ y: "320%", opacity: [0, 1, 0] }}
                    transition={{ duration: 1, ease: "easeInOut", delay: 0.1 }}
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
