"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { AuroraBackground } from "@/components/graphics/AuroraBackground";
import { GridBackground } from "@/components/graphics/GridBackground";
import { NodeNetwork } from "@/components/graphics/NodeNetwork";
import { GlowOrbit } from "@/components/graphics/GlowOrbit";
import { TechFrame } from "@/components/graphics/TechFrame";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { site, primaryCta } from "@/content/site";
import { EASE } from "@/lib/motion";

const headline = "Nous créons les contenus et les expériences web qui donnent de l'impact à vos projets.";
const highlight = ["impact"];

export function Hero() {
  const reduce = useReducedMotion();
  const visualRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    if (reduce || !visualRef.current) return;
    const rect = visualRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    visualRef.current.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateZ(0)`;
  };
  const onMouseLeave = () => {
    if (visualRef.current) visualRef.current.style.transform = "";
  };

  const words = headline.split(" ");

  return (
    <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
      <AuroraBackground />
      <GridBackground />
      <div className="absolute inset-0">
        <NodeNetwork />
      </div>
      <GlowOrbit className="right-[-6rem] top-24 h-72 w-72 opacity-40" />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left : copy */}
          <div>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
              <Kicker>{site.descriptor}</Kicker>
            </motion.div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-arctic-white sm:text-5xl lg:text-[3.4rem]">
              {words.map((w, i) => {
                const clean = w.replace(/[^a-zà-ÿ']/gi, "").toLowerCase();
                const isHot = highlight.includes(clean);
                return (
                  <motion.span
                    key={i}
                    className={isHot ? "text-gradient-blue" : undefined}
                    initial={reduce ? undefined : { opacity: 0, y: "0.5em" }}
                    animate={reduce ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.15 + i * 0.045 }}
                    style={{ display: "inline-block", marginRight: "0.28em" }}
                  >
                    {w}
                  </motion.span>
                );
              })}
            </h1>

            <motion.p
              className="mt-7 max-w-xl text-base leading-relaxed text-mist sm:text-lg"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.5 }}
            >
              WASLE est un studio collectif de marketing digital spécialisé dans la création de contenu, les sites vitrines et les landing pages. Nous réunissons stratégie, créativité et technologie pour construire une présence digitale claire, cohérente et professionnelle.
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.62 }}
            >
              <Button href={primaryCta.href} size="lg">
                {primaryCta.label} <ArrowUpRight className="h-5 w-5" />
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                Découvrir nos services <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>

          {/* Right : visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            className="relative"
          >
            <div ref={visualRef} className="transition-transform duration-300 ease-out will-change-transform">
              <TechFrame>
                <div className={reduce ? "" : "animate-float"}>
                  <Image
                    src="/brand/banner.png"
                    alt="Univers visuel WASLE : systèmes connectés et interface de contrôle"
                    width={1200}
                    height={460}
                    priority
                    className="h-auto w-full rounded-md"
                  />
                </div>
              </TechFrame>
            </div>
            {/* floating status chips */}
            <div className="pointer-events-none absolute -left-4 top-6 hidden rounded-md glass px-3 py-2 text-xs text-mist sm:block">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-neon-cyan align-middle animate-pulse-node" />
              Systèmes connectés
            </div>
            <div className="pointer-events-none absolute -bottom-4 right-6 hidden rounded-md glass px-3 py-2 text-xs text-mist sm:block">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-electric-blue align-middle animate-pulse-node" />
              De l&apos;idée à l&apos;impact
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
