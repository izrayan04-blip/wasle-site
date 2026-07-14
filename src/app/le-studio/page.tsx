import { Globe2, Share2, Zap, Users, Eye, Workflow, Network } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/motion/Reveal";
import { GridBackground } from "@/components/graphics/GridBackground";
import { NodeNetwork } from "@/components/graphics/NodeNetwork";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { GlobeClient } from "@/components/studio/GlobeClient";

export const metadata = pageMeta({
  title: "Le studio",
  description:
    "WASLE est un studio collectif de marketing digital 100 % remote. Une équipe distribuée dans le monde, des compétences connectées, une collaboration en temps réel.",
  path: "/le-studio",
});

const indicators = [
  { icon: Globe2, label: "100 % remote" },
  { icon: Users, label: "Équipe distribuée" },
  { icon: Share2, label: "Compétences connectées" },
  { icon: Zap, label: "Collaboration temps réel" },
];

const cards = [
  { icon: Eye, title: "Notre vision", text: "Créer des stratégies et des expériences digitales qui connectent les marques à leur audience et génèrent un impact durable." },
  { icon: Workflow, title: "Notre méthode", text: "Une approche collaborative et itérative, guidée par la donnée, la créativité et la performance à chaque étape de votre projet." },
  { icon: Network, title: "Notre réseau", text: "Un réseau mondial de talents et de partenaires spécialisés pour activer les meilleures compétences, au bon moment, pour vos objectifs." },
];

export default function StudioPage() {
  return (
    <>
      {/* HERO + GLOBE */}
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
        <div className="pointer-events-none absolute inset-0">
          <NodeNetwork />
        </div>
        <GridBackground />
        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <Kicker>Le studio</Kicker>
              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-arctic-white sm:text-5xl">
                Un studio collectif connecté depuis <span className="text-gradient-blue">les quatre coins du monde.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
                WASLE est un studio 100 % remote. Nous réunissons des talents en stratégie, création de contenu, webdesign et expertise digitale, répartis à travers le monde pour concevoir des solutions cohérentes, innovantes et à fort impact.
              </p>
              <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-lg border border-titanium/70 sm:grid-cols-4">
                {indicators.map((ind, i) => {
                  const Icon = ind.icon;
                  return (
                    <div key={ind.label} className={`border-titanium/60 p-5 text-center ${i < 3 ? "sm:border-r" : ""} ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b sm:border-b-0" : ""}`}>
                      <Icon className="mx-auto h-5 w-5 text-neon-cyan" />
                      <p className="mt-2.5 font-display text-[0.62rem] uppercase leading-tight tracking-widest text-mist">{ind.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <Reveal>
              <GlobeClient />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3 CARTES */}
      <section className="relative bg-deep-navy py-24">
        <GridBackground fine />
        <Container className="relative">
          <Kicker>Notre studio</Kicker>
          <h2 className="mt-4 font-display text-3xl font-bold text-arctic-white sm:text-4xl">
            Une vision, une méthode, un <span className="text-gradient-blue">réseau</span>.
          </h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {cards.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.title} delay={i * 0.08} className="hud-corners rounded-lg glass p-8">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-titanium bg-midnight/60 text-neon-cyan">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-arctic-white">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{c.text}</p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <FinalCTA
        title="Une expertise mondiale, un interlocuteur clair."
        text="Présentez-nous votre projet. Nous mobiliserons les compétences adaptées à vos besoins, où qu'elles se trouvent."
      />
    </>
  );
}
