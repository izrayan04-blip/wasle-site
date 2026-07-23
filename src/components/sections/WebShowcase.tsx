"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  Smartphone,
  MousePointerClick,
  Search,
  Gauge,
  ArrowUpRight,
} from "lucide-react";
import { NodeNetwork } from "@/components/graphics/NodeNetwork";
import { FloatCard, floatItemVariants as item } from "@/components/graphics/FloatCard";

const features = [
  { icon: Smartphone, label: "Responsive" },
  { icon: MousePointerClick, label: "UX/UI" },
  { icon: Search, label: "SEO" },
  { icon: Gauge, label: "Vitesse" },
];

export function WebShowcase() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="relative mx-auto h-[500px] w-full max-w-[440px] sm:h-[540px]"
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={{ show: { transition: { staggerChildren: 0.13 } } }}
    >
      {/* Réseau de nœuds + halo */}
      <NodeNetwork density={0.00016} className="opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,182,255,0.22),transparent_65%)] blur-2xl"
      />

      {/* Écran principal (moniteur) */}
      <motion.div
        variants={item}
        className="absolute left-1/2 top-8 z-10 w-[300px] max-w-[86%] -translate-x-1/2 sm:w-[340px]"
      >
        <div
          style={reduce ? undefined : { animation: "float 8s ease-in-out infinite" }}
        >
          {/* dalle */}
          <div className="relative rounded-xl border border-titanium bg-midnight p-2 shadow-card">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
              <Image
                src="/brand/service-web.png"
                alt="Aperçu d'un site vitrine WASLE"
                fill
                sizes="420px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-transparent to-midnight/40" />

              {/* barre de navigation simulée */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <Image src="/brand/logo.png" alt="" width={16} height={16} className="rounded" />
                  <span className="font-display text-[0.55rem] tracking-[0.2em] text-arctic-white">WASLE</span>
                </div>
                <span className="rounded-pill bg-electric-blue px-2 py-0.5 text-[0.5rem] font-semibold text-midnight">
                  Demander une démo
                </span>
              </div>

              {/* accroche simulée */}
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="font-display text-[0.78rem] font-bold leading-tight text-arctic-white">
                  Votre solution,<br />pensée pour performer.
                </p>
                <span className="mt-2 inline-flex items-center gap-1 rounded-pill bg-white/[0.06] px-2 py-1 text-[0.55rem] text-neon-cyan">
                  Découvrir la solution <ArrowUpRight className="h-2.5 w-2.5" />
                </span>
              </div>

              {/* balayage lumineux */}
              {!reduce && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/3"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent, rgba(0,229,255,0.14) 50%, transparent)",
                    animation: "method-scan 5.5s linear infinite",
                  }}
                />
              )}
            </div>
          </div>
          {/* pied du moniteur */}
          <div className="mx-auto mt-1 h-3.5 w-14 bg-gradient-to-b from-titanium to-titanium/40" />
          <div className="mx-auto h-1.5 w-28 rounded-full bg-titanium" />
        </div>
      </motion.div>

      {/* Téléphone au premier plan (responsive) */}
      <motion.div variants={item} className="absolute bottom-6 left-1 z-30">
        <div
          className="relative h-[210px] w-[104px] rounded-[1.4rem] border border-titanium bg-midnight p-1.5 shadow-card"
          style={reduce ? undefined : { animation: "float 7s ease-in-out 0.8s infinite" }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[1.1rem]">
            <Image
              src="/brand/service-web.png"
              alt="Version mobile du site"
              fill
              sizes="104px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent" />
            <div className="absolute inset-x-0 top-0 flex items-center gap-1 p-2">
              <Image src="/brand/logo.png" alt="" width={12} height={12} className="rounded" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Carte : Fiable & sécurisé (haut droite) */}
      <FloatCard className="right-0 top-0 z-20 w-[142px]" delay={0.7} reduce={reduce}>
        <p className="kicker !text-[0.55rem] !text-graphite">
          <ShieldCheck className="mr-1 inline h-3 w-3 text-neon-cyan" />
          Fiable &amp; sécurisé
        </p>
        <p className="mt-1.5 text-[0.62rem] leading-snug text-mist">
          Infrastructure robuste et données protégées.
        </p>
      </FloatCard>

      {/* Carte : Performance (droite bas) */}
      <FloatCard className="bottom-24 right-0 z-20 w-[140px]" delay={1.2} reduce={reduce}>
        <p className="kicker !text-[0.55rem] !text-graphite">
          <Zap className="mr-1 inline h-3 w-3 text-neon-cyan" />
          Performance
        </p>
        <p className="mt-1.5 text-[0.62rem] leading-snug text-mist">
          Chargement optimisé, expérience fluide.
        </p>
      </FloatCard>

      {/* Carte : atouts (bas droite, sous le moniteur) */}
      <FloatCard className="bottom-2 right-2 z-20 w-[196px]" delay={1.5} reduce={reduce}>
        <div className="grid grid-cols-4 gap-1.5">
          {features.map(({ icon: Ic, label }) => (
            <div key={label} className="flex flex-col items-center gap-1 text-center">
              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-titanium/80 text-neon-cyan">
                <Ic className="h-3.5 w-3.5" />
              </span>
              <span className="text-[0.5rem] leading-tight text-mist">{label}</span>
            </div>
          ))}
        </div>
      </FloatCard>
    </motion.div>
  );
}
