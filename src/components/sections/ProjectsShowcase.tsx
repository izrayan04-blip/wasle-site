"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusTag } from "@/components/ui/Badge";
import { projects } from "@/content/projects";
import { staggerContainer, fadeUp } from "@/lib/motion";

export function ProjectsShowcase() {
  return (
    <section className="relative py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Concepts & projets en développement"
          title={<>Nos <span className="text-gradient-blue">réalisations</span> et concepts.</>}
          intro="WASLE démarre son activité : cette section présente des projets internes et des concepts. Chaque élément porte un statut clair — aucun faux client, aucun faux résultat."
        />

        <motion.div
          className="mt-14 grid gap-6 sm:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {projects.map((p) => (
            <motion.article
              key={p.title}
              variants={fadeUp}
              className="hud-corners group relative overflow-hidden rounded-lg glass transition-all duration-300 hover:-translate-y-1 hover:border-neon-cyan/50 hover:shadow-glow"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/30 to-transparent" />
                <div className="absolute left-4 top-4">
                  <StatusTag status={p.status} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-arctic-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{p.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
