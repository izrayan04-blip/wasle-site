import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { GridBackground } from "@/components/graphics/GridBackground";

export function RecruitmentTeaser() {
  return (
    <section className="relative overflow-hidden bg-deep-navy py-24">
      <GridBackground fine />
      <Container className="relative">
        <Reveal className="hud-corners relative overflow-hidden rounded-lg glass-strong px-8 py-14 text-center sm:px-14">
          <p className="kicker !text-neon-cyan">Recrutement</p>
          <h2 className="mx-auto mt-5 max-w-2xl font-display text-2xl font-bold leading-tight text-arctic-white sm:text-3xl">
            Vous souhaitez construire l&apos;aventure WASLE avec nous ?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-mist">
            Nous recherchons des profils créatifs, techniques et autonomes capables de travailler à distance sur des projets variés.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/recrutement" variant="secondary" size="lg">
              Découvrir les profils recherchés <ArrowUpRight className="h-5 w-5" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
