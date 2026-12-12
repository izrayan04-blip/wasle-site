import { ArrowUpRight, Play } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { StatusTag } from "@/components/ui/Badge";
import { Button, buttonClass } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { OpenDemoButton, ShowroomProvider, type ViewerGroup } from "@/components/showroom/LiveViewer";
import { SitePreview } from "@/components/showroom/SiteCard";
import { storeIcons } from "@/components/showroom/icons";
import { storeItems, type StoreItem } from "@/content/store";

export const metadata = pageMeta({
  title: "Wasle Store",
  description:
    "Des projets déjà construits et mis en ligne par WASLE, disponibles à la reprise : serveur de jeu, site, launcher et communauté. Prix sur demande.",
  path: "/store",
});

const groups: ViewerGroup[] = storeItems.map((item) => ({
  name: item.name,
  audience: item.kind,
  versions: [item.version],
}));

export default function StorePage() {
  return (
    <ShowroomProvider groups={groups}>
      <PageHero
        eyebrow="Wasle Store"
        title={
          <>
            Des projets <span className="text-gradient-blue">prêts à reprendre</span>.
          </>
        }
        intro="Des projets conçus et mis en ligne par WASLE, disponibles à la reprise. Chaque fiche montre ce qui est inclus ; le prix est communiqué sur demande."
      />

      <section className="relative pb-24 sm:pb-28">
        <Container className="space-y-24">
          {storeItems.map((item) => (
            <StoreProduct key={item.slug} item={item} />
          ))}
        </Container>
      </section>

      <FinalCTA />
    </ShowroomProvider>
  );
}

function StoreProduct({ item }: { item: StoreItem }) {
  return (
    <article id={item.slug} className="grid scroll-mt-28 items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
      <div className="group/card lg:sticky lg:top-28">
        <SitePreview name={item.name} accent={item.accent} version={item.version} large />
      </div>

      <div>
        <Kicker>{item.kind}</Kicker>
        <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-arctic-white sm:text-4xl">
          {item.name}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-mist">{item.tagline}</p>

        <h3 className="mt-9 text-xs font-medium uppercase tracking-[0.16em] text-mist">Inclus</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {item.includes.map((inc) => {
            const Icon = storeIcons[inc.icon];
            return (
              <li key={inc.label} className="rounded-md border border-titanium/80 bg-white/[0.02] p-4">
                <span className="flex items-center gap-2.5 font-medium text-arctic-white">
                  <Icon aria-hidden className="h-[18px] w-[18px] flex-none text-neon-cyan" />
                  {inc.label}
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-mist">{inc.detail}</span>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg glass p-5">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-mist">Prix</p>
            <p className="mt-1 font-display text-xl font-semibold text-arctic-white">
              {item.price.mode === "fixe" ? item.price.label : "Sur demande"}
            </p>
          </div>
          <StatusTag status={item.version.status} />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={`/contact?projet=${item.slug}`} size="lg">
            Demander le dossier <ArrowUpRight aria-hidden className="h-5 w-5" />
          </Button>
          <OpenDemoButton version={item.version} className={buttonClass("secondary", "lg")}>
            Tester le site <Play aria-hidden className="h-4 w-4 fill-current" />
          </OpenDemoButton>
        </div>
      </div>
    </article>
  );
}
