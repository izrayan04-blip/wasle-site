"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PhoneFrame, Shot } from "@/components/showroom/Devices";
import { getCaptures } from "@/lib/captures";
import { EASE } from "@/lib/motion";

/** Applications mises en avant (captures à jour automatiquement). */
const FAN = [
  { id: "night-burger", slug: "commande-restaurant", name: "Night Burger Club", x: -112, y: 7, rotate: -11, scale: 0.88 },
  { id: "fadedbylo", slug: "wasle-barber", name: "Wasle Barber", x: -38, y: 0, rotate: -3.5, scale: 1 },
  { id: "crousty-house", slug: "commande-restaurant", name: "Crousty House", x: 38, y: 0, rotate: 3.5, scale: 1 },
  { id: "gemvalue", slug: "wasle-gemvalue", name: "Wasle GemValue", x: 112, y: 7, rotate: 11, scale: 0.88 },
] as const;

/** Accueil : un éventail d'applications qui s'ouvre, vers la page Réalisations. */
export function ShowroomTeaser() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[62%] h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,182,255,0.16),transparent_62%)] blur-2xl"
      />
      <Container className="relative">
        <SectionHeading
          align="center"
          eyebrow="Réalisations"
          title={
            <>
              Nos réalisations, à tester <span className="text-gradient-blue">en direct</span>.
            </>
          }
          intro="Applications, sites vitrines et e-commerce : ouvrez une démo et utilisez-la comme vos clients."
        />

        <motion.div
          className="relative mx-auto mt-14 h-[clamp(300px,52vw,470px)] max-w-[760px]"
          initial={reduce ? false : "stacked"}
          animate={reduce ? "fanned" : undefined}
          whileInView={reduce ? undefined : "fanned"}
          viewport={{ once: true, amount: 0.35 }}
        >
          {FAN.map((p, i) => (
            <div
              key={p.id}
              className="absolute left-1/2 top-0 w-[clamp(118px,22vw,210px)] -translate-x-1/2"
              style={{ zIndex: i === 1 || i === 2 ? 2 : 1 }}
            >
              <motion.div
                variants={{
                  stacked: { x: "0%", y: 30, rotate: 0, scale: 0.9, opacity: 0 },
                  fanned: {
                    x: `${p.x}%`,
                    y: `${p.y}%`,
                    rotate: p.rotate,
                    scale: p.scale,
                    opacity: 1,
                    transition: { duration: 0.95, ease: EASE, delay: 0.1 + Math.abs(i - 1.5) * 0.12 },
                  },
                }}
              >
                <Link
                  href={`/realisations#${p.slug}`}
                  aria-label={`${p.name} : voir la démo`}
                  className="group block transition-transform duration-500 ease-out hover:-translate-y-3"
                >
                  <PhoneFrame className="transition-shadow duration-500 group-hover:shadow-[0_30px_80px_-20px_rgba(0,182,255,0.4)]">
                    <Shot file={getCaptures(p.id).mobile} alt="" sizes="210px" fallbackLabel={p.name} />
                  </PhoneFrame>
                </Link>
              </motion.div>
            </div>
          ))}
        </motion.div>

        <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-10">
          <Button href="/realisations" size="lg">
            Voir toutes les réalisations <ArrowRight aria-hidden className="h-4 w-4" />
          </Button>
          <Button href="/store" variant="secondary" size="lg">
            <ShoppingBag aria-hidden className="h-4 w-4" /> Wasle Store
          </Button>
        </div>
      </Container>
    </section>
  );
}
