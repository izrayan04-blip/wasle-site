"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useTransform, useReducedMotion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { GridBackground } from "@/components/graphics/GridBackground";
import { methodSteps } from "@/content/method";
import { EASE } from "@/lib/motion";

export function MethodPinned() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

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
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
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
                            i === active ? "text-arctic-white" : "text-graphite"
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
              <div className="hud-corners relative w-full overflow-hidden rounded-lg glass-strong p-10 shadow-card">
                <div aria-hidden className="pointer-events-none absolute right-6 top-6 h-20 w-20 opacity-40">
                  <svg viewBox="0 0 100 100" className="h-full w-full">
                    <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(0,229,255,0.35)" strokeWidth="0.8" strokeDasharray="4 6" />
                    <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(0,182,255,0.4)" strokeWidth="0.8" />
                    <circle cx="50" cy="4" r="2.5" fill="#00E5FF" />
                  </svg>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <span className="font-display text-6xl font-bold text-gradient-blue sm:text-7xl">
                      {methodSteps[active].num}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-arctic-white sm:text-3xl">
                      {methodSteps[active].title}
                    </h3>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-mist">
                      {methodSteps[active].text}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-10 flex gap-1.5">
                  {methodSteps.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                        i <= active ? "bg-neon-cyan" : "bg-titanium"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
