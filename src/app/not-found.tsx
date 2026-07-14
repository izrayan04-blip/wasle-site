import { ArrowUpRight, Home } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AuroraBackground } from "@/components/graphics/AuroraBackground";
import { GridBackground } from "@/components/graphics/GridBackground";
import { GlowOrbit } from "@/components/graphics/GlowOrbit";
import { primaryCta } from "@/content/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <AuroraBackground />
      <GridBackground />
      <GlowOrbit className="left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 opacity-25" />
      <Container className="relative text-center">
        <p className="kicker mx-auto w-fit">Signal perdu</p>
        <h1 className="mt-6 font-display text-7xl font-bold text-gradient sm:text-8xl">404</h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-mist">
          Cette page n&apos;existe pas ou a été déplacée. Reconnectons-nous à la bonne trajectoire.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="/" size="lg">
            <Home className="h-5 w-5" /> Retour à l&apos;accueil
          </Button>
          <Button href={primaryCta.href} variant="secondary" size="lg">
            {primaryCta.label} <ArrowUpRight className="h-5 w-5" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
