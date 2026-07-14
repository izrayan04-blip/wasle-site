import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { AuroraBackground } from "@/components/graphics/AuroraBackground";
import { GlowOrbit } from "@/components/graphics/GlowOrbit";
import { primaryCta } from "@/content/site";

type Props = { title?: string; text?: string };

export function FinalCTA({
  title = "Un projet à structurer, créer ou mettre en ligne ?",
  text = "Présentez-nous votre idée. Nous analyserons vos besoins avant de vous proposer une solution adaptée.",
}: Props) {
  return (
    <section className="relative overflow-hidden py-28">
      <AuroraBackground />
      <GlowOrbit className="left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 opacity-30" />
      <Container className="relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold leading-tight text-arctic-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-mist">{text}</p>
          <div className="mt-10 flex justify-center">
            <Button href={primaryCta.href} size="lg">
              {primaryCta.label} <ArrowUpRight className="h-5 w-5" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
