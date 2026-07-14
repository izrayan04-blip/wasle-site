"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, PenTool, MonitorSmartphone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { primaryCta } from "@/content/site";

const cards = [
  {
    icon: PenTool,
    title: "Création de contenu",
    text: "Visuels, vidéos courtes et formats adaptés aux réseaux sociaux pour renforcer votre image et attirer l'attention de votre audience.",
    href: "/services#creation-de-contenu",
    cta: "Découvrir la création de contenu",
    image: "/brand/service-contenu.png",
  },
  {
    icon: MonitorSmartphone,
    title: "Sites vitrines & landing pages",
    text: "Des pages web modernes, responsive et structurées pour présenter votre activité, valoriser votre offre et générer des contacts.",
    href: "/services#sites-landing-pages",
    cta: "Découvrir nos solutions web",
    image: "/brand/service-web.png",
  },
];

export function ServicesOverview() {
  const reduce = useReducedMotion();
  return (
    <section className="relative py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title={<>Deux savoir-faire, <span className="text-gradient-blue">une même exigence</span>.</>}
          intro="WASLE se concentre sur deux domaines à fort impact, du concept à la mise en ligne."
        />

        <motion.div
          className="mt-14 grid gap-6 md:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <motion.div key={c.title} variants={fadeUp}>
                <Link
                  href={c.href}
                  className="hud-corners group relative block overflow-hidden rounded-lg glass transition-all duration-300 hover:-translate-y-1 hover:border-neon-cyan/50 hover:shadow-glow"
                >
                  <div className="relative h-44 overflow-hidden sm:h-52">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      className={`object-cover opacity-70 transition-transform duration-500 ${reduce ? "" : "group-hover:scale-105"}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/40 to-transparent" />
                  </div>
                  <div className="p-7">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-titanium bg-midnight/60 text-neon-cyan">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-arctic-white">{c.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-mist">{c.text}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-blue transition-colors group-hover:text-neon-cyan">
                      {c.cta} <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-12 flex justify-center">
          <Button href={primaryCta.href} size="lg">
            {primaryCta.label} <ArrowUpRight className="h-5 w-5" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
