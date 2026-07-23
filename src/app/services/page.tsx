import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { ContentShowcase } from "@/components/sections/ContentShowcase";
import { WebShowcase } from "@/components/sections/WebShowcase";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ConversionFunnel } from "@/components/sections/ConversionFunnel";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { services } from "@/content/services";
import { primaryCta } from "@/content/site";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Création de contenu pour les réseaux sociaux et sites vitrines & landing pages. Deux savoir-faire WASLE, du concept à la mise en ligne, sur devis.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Des solutions digitales pensées pour donner de la <span className="text-gradient-blue">force</span> à vos projets.</>}
        intro="WASLE accompagne les marques et porteurs de projets dans la création de contenus et d'expériences web professionnelles. Chaque mission commence par une compréhension claire des besoins avant de passer à la conception."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button href={primaryCta.href}>{primaryCta.label} <ArrowUpRight className="h-4 w-4" /></Button>
          <div className="flex flex-wrap gap-2">
            <Link href="#sites-landing-pages" className="rounded-pill border border-titanium px-4 py-2 text-sm text-mist transition-colors hover:border-neon-cyan/60 hover:text-arctic-white">Sites & landing pages</Link>
            <Link href="#creation-de-contenu" className="rounded-pill border border-titanium px-4 py-2 text-sm text-mist transition-colors hover:border-neon-cyan/60 hover:text-arctic-white">Création de contenu</Link>
            <Link href="#process" className="rounded-pill border border-titanium px-4 py-2 text-sm text-mist transition-colors hover:border-neon-cyan/60 hover:text-arctic-white">Notre process</Link>
            <Link href="#tunnel-de-conversion" className="rounded-pill border border-titanium px-4 py-2 text-sm text-mist transition-colors hover:border-neon-cyan/60 hover:text-arctic-white">Tunnel de conversion</Link>
          </div>
        </div>
      </PageHero>

      {services.map((s, i) => (
        <ServiceDetail
          key={s.id}
          service={s}
          alt={i % 2 === 1}
          visual={
            s.id === "creation-de-contenu" ? (
              <ContentShowcase />
            ) : s.id === "sites-landing-pages" ? (
              <WebShowcase />
            ) : undefined
          }
        />
      ))}

      <ProcessTimeline />

      <ConversionFunnel />

      {/* Devis */}
      <section className="relative bg-deep-navy py-24">
        <Container>
          <Reveal className="hud-corners mx-auto max-w-3xl rounded-lg glass-strong p-10 text-center">
            <p className="kicker !text-neon-cyan">Sur devis</p>
            <h2 className="mt-4 font-display text-2xl font-bold text-arctic-white sm:text-3xl">Une proposition adaptée à votre projet.</h2>
            <p className="mx-auto mt-4 max-w-xl text-mist">
              Nos prestations sont réalisées sur devis. Le périmètre, les délais et les livrables sont définis après un premier échange.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href={primaryCta.href} size="lg">{primaryCta.label} <ArrowUpRight className="h-5 w-5" /></Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
