"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Compass, Route, PenTool, Code2, Rocket, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { GridBackground } from "@/components/graphics/GridBackground";
import { serviceProcess, type ProcessStep } from "@/content/funnel";
import { EASE } from "@/lib/motion";

const iconMap = { Compass, Route, PenTool, Code2, Rocket } as const;

function Node({ step }: { step: ProcessStep }) {
  const Icon = iconMap[step.icon];
  return (
    <span className="relative flex h-14 w-14 flex-none items-center justify-center rounded-full border border-titanium bg-midnight text-neon-cyan shadow-glow transition-colors">
      <Icon className="h-6 w-6" aria-hidden />
      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border border-neon-cyan/60 bg-deep-navy font-display text-[0.55rem] text-neon-cyan">
        {step.num}
      </span>
    </span>
  );
}

export function ProcessTimeline() {
  const reduce = useReducedMotion();

  return (
    <section id="process" className="relative scroll-mt-24 overflow-hidden bg-deep-navy py-20 sm:py-28">
      <GridBackground />
      <Container className="relative">
        <div className="max-w-2xl">
          <Kicker>Notre process</Kicker>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-arctic-white sm:text-4xl">
            Cinq étapes claires, de l&apos;idée à la <span className="text-gradient-blue">mise en ligne</span>.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-mist">
            Une méthode balisée pour avancer sereinement : vous savez toujours où en est votre projet.
          </p>
        </div>

        {/* --- Desktop : frise horizontale --- */}
        <div className="relative mt-16 hidden lg:block">
          {/* rail + progression animée */}
          <div className="absolute left-[10%] right-[10%] top-7 h-px -translate-y-1/2 bg-titanium">
            <motion.div
              className="h-px origin-left bg-gradient-to-r from-electric-blue to-neon-cyan"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.4, ease: EASE }}
            />
          </div>
          <ol className="relative grid grid-cols-5">
            {serviceProcess.map((step, i) => (
              <motion.li
                key={step.num}
                className="flex flex-col items-center px-3 text-center"
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.2 + i * 0.18 }}
              >
                <Node step={step} />
                <h3 className="mt-5 font-display text-base tracking-wide text-arctic-white">{step.title}</h3>
                <p className="mt-1 text-sm text-mist">{step.caption}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* --- Mobile / tablette : frise verticale --- */}
        <ol className="relative mt-12 space-y-8 border-l border-titanium pl-0 lg:hidden">
          {serviceProcess.map((step, i) => (
            <motion.li
              key={step.num}
              className="relative flex items-start gap-4 pl-6"
              initial={reduce ? false : { opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.1 }}
            >
              <Node step={step} />
              <div className="pt-1">
                <h3 className="font-display text-base tracking-wide text-arctic-white">{step.title}</h3>
                <p className="mt-1 text-sm text-mist">{step.caption}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="mt-14 flex items-center gap-2 text-sm text-graphite">
          <span>Un accompagnement de bout en bout</span>
          <ChevronRight className="h-4 w-4 text-neon-cyan" aria-hidden />
        </div>
      </Container>
    </section>
  );
}
