import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ShowroomProvider, type ViewerGroup } from "@/components/showroom/LiveViewer";
import { ShowroomHero } from "@/components/showroom/ShowroomHero";
import { AppStage } from "@/components/showroom/AppStage";
import { SiteCard } from "@/components/showroom/SiteCard";
import { showroom, showroomCategories } from "@/content/showroom";
import { cn } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Réalisations",
  description:
    "E-commerce, applications et sites vitrines conçus par WASLE, à tester en direct : boutiques en ligne, réservation, commande en ligne, commande à table par QR code et plus.",
  path: "/realisations",
});

const groups: ViewerGroup[] = showroom
  .filter((item) => item.versions.length > 0)
  .map((item) => ({ name: item.name, audience: item.audience, versions: item.versions }));

export default function RealisationsPage() {
  const byCategory = (id: string) => showroom.filter((item) => item.category === id);
  const chips = showroomCategories.map((c) => ({ id: c.id, label: c.label, count: byCategory(c.id).length }));

  return (
    <ShowroomProvider groups={groups}>
      <ShowroomHero chips={chips} />

      {/* Sections dans l'ordre de showroomCategories : e-commerce, applications, sites vitrines. */}
      {showroomCategories.map((cat, ci) => (
        <section
          key={cat.id}
          id={cat.id}
          className={cn(
            "relative scroll-mt-24 py-20 sm:py-28",
            cat.id === "applications" && "overflow-x-clip",
            ci % 2 === 1 ? "bg-deep-navy" : "bg-midnight"
          )}
        >
          <Container>
            <SectionHeading eyebrow={cat.label} title={cat.title} intro={cat.intro} />
            {cat.id === "applications" ? (
              <div className="mt-16 space-y-28 sm:mt-20 sm:space-y-36">
                {byCategory(cat.id).map((item, i) => (
                  <AppStage key={item.slug} item={item} flip={i % 2 === 1} />
                ))}
              </div>
            ) : (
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
            )}
          </Container>
        </section>
      ))}

      <FinalCTA
        title="Une solution comme celles-ci pour votre établissement ?"
        text="Présentez-nous votre activité : nous vous dirons quelle solution vous correspond."
      />
    </ShowroomProvider>
  );
}
