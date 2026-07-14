import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { AuroraBackground } from "@/components/graphics/AuroraBackground";
import { GridBackground } from "@/components/graphics/GridBackground";
import { Reveal } from "@/components/motion/Reveal";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
      <AuroraBackground />
      <GridBackground />
      <Container className="relative">
        <Reveal className="max-w-3xl">
          <Kicker>{eyebrow}</Kicker>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.14] tracking-tight text-arctic-white sm:text-5xl">
            {title}
          </h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{intro}</p>}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}
