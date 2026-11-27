import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ShowroomProvider, type ViewerGroup } from "@/components/showroom/LiveViewer";
import { ShowroomHero } from "@/components/showroom/ShowroomHero";
import { AppStage } from "@/components/showroom/AppStage";
import { SiteCard } from "@/components/showroom/SiteCard";
import { BrowserFrame, Shot } from "@/components/showroom/Devices";
import { hostOf, showroom, showroomCategories } from "@/content/showroom";
import { storeItems } from "@/content/store";
import { getCaptures } from "@/lib/captures";
import { cn } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Réalisations",
  description:
    "Applications, sites vitrines et e-commerce conçus par WASLE, à tester en direct : réservation, commande en ligne, commande à table par QR code et plus.",
  path: "/realisations",
});

const groups: ViewerGroup[] = showroom
  .filter((item) => item.versions.length > 0)
  .map((item) => ({ name: item.name, audience: item.audience, versions: item.versions }));

export default function RealisationsPage() {
  const byCategory = (id: string) => showroom.filter((item) => item.category === id);
  const chips = showroomCategories.map((c) => ({ id: c.id, label: c.label, count: byCategory(c.id).length }));
  const [apps, sites, shops] = showroomCategories;
  const featured = storeItems[0];

  return (
    <ShowroomProvider groups={groups}>
      <ShowroomHero chips={chips} />

      {/* Applications */}
      <section id={apps.id} className="relative scroll-mt-24 overflow-x-clip py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow={apps.label} title={apps.title} intro={apps.intro} />
          <div className="mt-16 space-y-28 sm:mt-20 sm:space-y-36">
            {byCategory(apps.id).map((item, i) => (
              <AppStage key={item.slug} item={item} flip={i % 2 === 1} />
            ))}
          </div>
        </Container>
      </section>

      {/* Sites vitrines et e-commerce */}
      {[sites, shops].map((cat, ci) => (
        <section
          key={cat.id}
          id={cat.id}
          className={cn("relative scroll-mt-24 py-20 sm:py-28", ci === 0 ? "bg-deep-navy" : "bg-midnight")}
        >
          <Container>
            <SectionHeading eyebrow={cat.label} title={cat.title} intro={cat.intro} />
            <div
              className={cn(
                "mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2",
                byCategory(cat.id).length > 2 && "lg:grid-cols-3"
              )}
            >
              {byCategory(cat.id).map((item, i) => (
                <SiteCard
                  key={item.slug}
                  index={i}
                  name={item.name}
                  audience={item.audience}
                  tagline={item.tagline}
                  accent={item.accent}
                  version={item.versions[0]}
                />
              ))}
            </div>
          </Container>
        </section>
      ))}

      {/* Wasle Store */}
      {featured && (
        <section className="relative py-20 sm:py-24">
          <Container>
            <Link
              href="/store"
              className="hud-corners group grid items-center gap-8 overflow-hidden rounded-lg glass-strong p-6 transition-colors hover:border-neon-cyan/50 sm:p-10 lg:grid-cols-[1fr_1.1fr]"
            >
              <div>
                <p className="kicker">Wasle Store</p>
                <h2 className="mt-4 font-display text-2xl font-bold text-arctic-white sm:text-3xl">
                  Des projets déjà en ligne, prêts à être repris.
                </h2>
                <p className="mt-4 text-mist">
                  Site, launcher, serveur, communauté : des projets complets conçus par WASLE. À commencer par{" "}
                  {featured.name}.
                </p>
                <span className="mt-7 inline-flex items-center gap-2 font-medium text-neon-cyan">
                  Découvrir le Store
                  <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
              <div className="transition-transform duration-500 group-hover:-translate-y-1 lg:rotate-[1.5deg]">
                <BrowserFrame host={hostOf(featured.version.url)}>
                  <Shot
                    file={getCaptures(featured.version.id).desktop}
                    alt={`${featured.name} : page d'accueil`}
                    sizes="(max-width: 1024px) 90vw, 560px"
                    fallbackLabel={featured.name}
                    accent={featured.accent}
                  />
                </BrowserFrame>
              </div>
            </Link>
          </Container>
        </section>
      )}

      <FinalCTA
        title="Une solution comme celles-ci pour votre établissement ?"
        text="Présentez-nous votre activité : nous vous dirons quelle solution vous correspond."
      />
    </ShowroomProvider>
  );
}
