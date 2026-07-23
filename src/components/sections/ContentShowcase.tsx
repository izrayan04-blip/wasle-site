"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Instagram,
  Linkedin,
  Youtube,
  Facebook,
  Twitter,
  Heart,
  MessageCircle,
  Send,
  Palette,
  CalendarDays,
  AudioLines,
} from "lucide-react";
import { NodeNetwork } from "@/components/graphics/NodeNetwork";
import { FloatCard, floatItemVariants as item } from "@/components/graphics/FloatCard";

const socials = [Instagram, Linkedin, Youtube, Facebook, Twitter];

export function ContentShowcase() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="relative mx-auto h-[560px] w-full max-w-[560px] sm:h-[600px]"
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={{ show: { transition: { staggerChildren: 0.13 } } }}
    >
      {/* Réseau de nœuds en fond */}
      <NodeNetwork density={0.00016} className="opacity-70" />
      {/* Halo central */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,182,255,0.22),transparent_65%)] blur-2xl"
      />

      {/* Téléphone central : un contenu en cours de création */}
      <motion.div
        variants={item}
        className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
      >
        <div
          className="relative h-[400px] w-[196px] rounded-[2rem] border border-titanium bg-midnight p-2 shadow-card"
          style={reduce ? undefined : { animation: "float 8s ease-in-out infinite" }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
            <Image
              src="/brand/banner.png"
              alt="Exemple de contenu WASLE en préparation"
              fill
              sizes="196px"
              className="object-cover"
            />
            {/* dégradé bas */}
            <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-transparent" />
            {/* header appli */}
            <div className="absolute inset-x-0 top-0 flex items-center gap-2 p-3">
              <Image src="/brand/logo.png" alt="" width={22} height={22} className="rounded" />
              <span className="font-display text-[0.6rem] tracking-[0.2em] text-arctic-white">WASLE</span>
            </div>
            {/* légende + interactions (sans compteurs inventés) */}
            <div className="absolute inset-x-0 bottom-0 p-3">
              <p className="font-display text-[0.72rem] leading-tight text-arctic-white">
                CONNECTER<br />L&apos;IDÉE À L&apos;IMPACT.
              </p>
              <div className="mt-3 flex items-center gap-4 text-neon-cyan">
                <Heart className="h-4 w-4" />
                <MessageCircle className="h-4 w-4" />
                <Send className="h-4 w-4" />
              </div>
            </div>
            {/* balayage lumineux */}
            {!reduce && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-1/3"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent, rgba(0,229,255,0.14) 50%, transparent)",
                  animation: "method-scan 5s linear infinite",
                }}
              />
            )}
          </div>
        </div>
      </motion.div>

      {/* Carte : Formats multicanaux (haut droite) */}
      <FloatCard className="right-0 top-2 z-20 w-[150px]" delay={0.6} reduce={reduce}>
        <p className="kicker !text-[0.55rem] !text-graphite">Formats multicanaux</p>
        <div className="mt-2 grid grid-cols-5 gap-1.5">
          {socials.map((Ic, i) => (
            <span
              key={i}
              className="flex h-6 w-6 items-center justify-center rounded-md border border-titanium/80 text-neon-cyan"
            >
              <Ic className="h-3.5 w-3.5" />
            </span>
          ))}
        </div>
      </FloatCard>

      {/* Carte : Direction artistique (haut gauche) */}
      <FloatCard className="left-0 top-6 z-20 w-[150px]" delay={1.1} reduce={reduce}>
        <p className="kicker !text-[0.55rem] !text-graphite">
          <Palette className="mr-1 inline h-3 w-3 text-neon-cyan" />
          Direction artistique
        </p>
        <div className="mt-2 flex gap-1.5">
          <span className="h-6 flex-1 rounded bg-electric-blue" />
          <span className="h-6 flex-1 rounded bg-neon-cyan" />
          <span className="h-6 flex-1 rounded bg-titanium" />
          <span className="h-6 flex-1 rounded bg-arctic-white" />
        </div>
        <p className="mt-2 font-display text-lg leading-none text-arctic-white">
          Aa<span className="text-graphite"> —</span>
        </p>
      </FloatCard>

      {/* Carte : Stratégie éditoriale (milieu gauche, cachée en très petit) */}
      <FloatCard className="-left-2 top-1/2 z-0 hidden w-[132px] sm:block" delay={1.6} reduce={reduce}>
        <p className="kicker !text-[0.55rem] !text-graphite">
          <CalendarDays className="mr-1 inline h-3 w-3 text-neon-cyan" />
          Planning
        </p>
        <div className="mt-2 grid grid-cols-4 gap-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className={`h-4 rounded-sm ${i % 3 === 0 ? "bg-neon-cyan/70" : "bg-titanium/70"}`}
            />
          ))}
        </div>
      </FloatCard>

      {/* Carte : Production & montage (bas) */}
      <FloatCard className="bottom-2 right-2 z-20 w-[190px]" delay={0.9} reduce={reduce}>
        <p className="kicker !text-[0.55rem] !text-graphite">
          <AudioLines className="mr-1 inline h-3 w-3 text-neon-cyan" />
          Production &amp; montage
        </p>
        <div className="mt-2 flex h-8 items-center gap-[3px]">
          {Array.from({ length: 22 }).map((_, i) => {
            const h = 20 + Math.abs(Math.sin(i * 1.3)) * 80;
            return (
              <motion.span
                key={i}
                className="w-[3px] flex-1 rounded-full bg-gradient-to-t from-electric-blue to-neon-cyan"
                style={{ height: `${h}%` }}
                animate={reduce ? undefined : { scaleY: [1, 0.4 + Math.abs(Math.cos(i)) * 0.8, 1] }}
                transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity, delay: i * 0.05 }}
              />
            );
          })}
        </div>
      </FloatCard>

      {/* Carte : Cohérence de marque (bas gauche) */}
      <FloatCard className="bottom-6 left-0 z-20 w-[128px]" delay={1.4} reduce={reduce}>
        <p className="kicker !text-[0.55rem] !text-graphite">Cohérence de marque</p>
        <div className="mt-2 flex items-center gap-2">
          <Image src="/brand/logo.png" alt="Logo WASLE" width={30} height={30} className="rounded" />
          <span className="h-8 w-px bg-titanium" />
          <span className="font-display text-[0.6rem] tracking-[0.18em] text-mist">WASLE</span>
        </div>
      </FloatCard>
    </motion.div>
  );
}
