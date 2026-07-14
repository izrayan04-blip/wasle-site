"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { advantages } from "@/content/whyWasle";
import { staggerContainer, fadeUp } from "@/lib/motion";

export function WhyWasle() {
  return (
    <section className="relative py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Pourquoi WASLE"
          title={<>Un studio pensé pour <span className="text-gradient-blue">votre projet</span>.</>}
          intro="Une organisation moderne et des principes clairs, sans faux chiffres ni promesses creuses — seulement une méthode de travail solide."
        />

        <motion.div
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {advantages.map((a) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.title}
                variants={fadeUp}
                className="hud-corners group relative overflow-hidden rounded-lg glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neon-cyan/40 hover:shadow-glow"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-titanium bg-midnight/60 text-neon-cyan transition-colors group-hover:border-neon-cyan/60">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-base font-semibold tracking-wide text-arctic-white">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{a.text}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
