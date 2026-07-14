"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Eye, Sparkles, ShieldCheck, Target, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";
import { GridBackground } from "@/components/graphics/GridBackground";
import { funnelStages, type FunnelStage } from "@/content/funnel";
import { primaryCta } from "@/content/site";
import { EASE } from "@/lib/motion";

const iconMap = { Eye, Sparkles, ShieldCheck, Target } as const;

/** Bandes trapézoïdales du funnel (SVG), de la plus large à la plus étroite. */
const bands = [
  { points: "20,20 380,20 350.5,79 49.5,79", cx: 200, cy: 52 },
  { points: "52.5,85 347.5,85 318,144 82,144", cx: 200, cy: 116 },
  { points: "85,150 315,150 285.5,209 114.5,209", cx: 200, cy: 182 },
  { points: "117.5,215 282.5,215 253,274 147,274", cx: 200, cy: 247 },
];

export function ConversionFunnel() {
  const reduce = useReducedMotion();

  return (
    <section id="tunnel-de-conversion" className="relative scroll-mt-24 overflow-hidden bg-midnight py-20 sm:py-28">
      <GridBackground fine />
      <Container className="relative">
        <div className="max-w-2xl">
          <Kicker>Tunnel de conversion</Kicker>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-arctic-white sm:text-4xl">
            De la visite au client, chaque étape est <span className="text-gradient-blue">pensée pour convertir</span>.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-mist">
            Nous ne créons pas juste de jolis visuels : nous construisons un parcours qui transforme
            l&apos;attention en action. Voici comment WASLE accompagne chaque étape de la décision.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          {/* Funnel graphique animé (décoratif) */}
          <div className="relative order-2 lg:order-1">
            <div className="hud-corners relative mx-auto max-w-[440px] rounded-lg glass p-6">
              <motion.svg
                viewBox="0 0 400 320"
                className="h-auto w-full"
                role="img"
                aria-label="Illustration du tunnel de conversion, du plus large (visite) au plus étroit (conversion)."
                initial={reduce ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                variants={{ show: { transition: { staggerChildren: 0.16 } } }}
              >
                <defs>
                  <linearGradient id="funnelGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00E5FF" />
                    <stop offset="100%" stopColor="#005f9e" />
                  </linearGradient>
                </defs>
                {bands.map((b, i) => (
                  <motion.g
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: -10 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                    }}
                  >
                    <polygon
                      points={b.points}
                      fill="url(#funnelGrad)"
                      fillOpacity={0.16 + i * 0.16}
                      stroke="rgba(0,229,255,0.5)"
                      strokeWidth={0.8}
                    />
                    <text
                      x={b.cx}
                      y={b.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-arctic-white font-display"
                      style={{ fontSize: 13, letterSpacing: "0.05em" }}
                    >
                      {funnelStages[i]?.label}
                    </text>
                  </motion.g>
                ))}
                {/* Cible finale */}
                <motion.g
                  variants={{
                    hidden: { opacity: 0, scale: 0.4 },
                    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: EASE } },
                  }}
                  style={{ transformOrigin: "200px 298px" }}
                >
                  <circle cx="200" cy="298" r="14" fill="none" stroke="#00E5FF" strokeWidth="1.4" />
                  <circle cx="200" cy="298" r="5" fill="#00E5FF" />
                </motion.g>
              </motion.svg>
            </div>
          </div>

          {/* Étapes détaillées (sémantique) */}
          <ol className="order-1 space-y-3 lg:order-2">
            {funnelStages.map((stage, i) => (
              <FunnelRow key={stage.key} stage={stage} index={i} reduce={!!reduce} />
            ))}
          </ol>
        </div>

        <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Button href={primaryCta.href} size="lg">
            {primaryCta.label} <ArrowUpRight className="h-5 w-5" />
          </Button>
          <p className="text-sm text-graphite">
            Un parcours clair, du premier contact à la conversion.
          </p>
        </div>
      </Container>
    </section>
  );
}

function FunnelRow({ stage, index, reduce }: { stage: FunnelStage; index: number; reduce: boolean }) {
  const Icon = iconMap[stage.icon];
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, ease: EASE, delay: index * 0.08 }}
      className="hud-corners group flex items-start gap-4 rounded-lg glass p-5 transition-colors hover:border-neon-cyan/40"
    >
      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-md border border-titanium bg-white/[0.02] text-neon-cyan transition-colors group-hover:border-neon-cyan/60">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-base tracking-wide text-arctic-white">{stage.label}</h3>
          {stage.value && (
            <span className="font-display text-lg font-bold text-gradient-blue">{stage.value}</span>
          )}
        </div>
        <p className="kicker !text-graphite !text-[0.6rem]">{stage.caption}</p>
        <p className="mt-2 text-sm leading-relaxed text-mist">{stage.text}</p>
      </div>
    </motion.li>
  );
}
