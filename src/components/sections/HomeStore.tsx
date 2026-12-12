import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { BrowserFrame, Shot } from "@/components/showroom/Devices";
import { hostOf } from "@/content/showroom";
import { storeItems } from "@/content/store";
import { getCaptures } from "@/lib/captures";

/**
 * Bandeau Wasle Store : le premier projet du Store, avec son site en capture.
 * Mis de côté le 2026-12-12 (non affiché) : voir src/app/_de-cote/README.md.
 */
export function HomeStore() {
  const item = storeItems[0];
  if (!item) return null;

  return (
    <section aria-labelledby="wasle-store" className="relative pb-24 sm:pb-28">
      <Container>
        <Reveal>
          <div className="group relative grid items-center gap-10 overflow-hidden rounded-2xl border border-titanium/80 bg-deep-navy/60 p-7 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:p-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(255,154,0,0.14),transparent_65%)]"
            />
            <div className="relative">
              <Kicker>Wasle Store</Kicker>
              <h2 id="wasle-store" className="mt-4 font-display text-3xl font-bold leading-tight text-arctic-white sm:text-4xl">
                Des projets clés en main, prêts à tourner.
              </h2>
              <p className="mt-4 max-w-md text-mist">
                <span className="text-arctic-white">{item.name}</span> : {item.tagline}
              </p>
              <div className="mt-8">
                <Button href="/store" size="lg">
                  Voir le Store <ArrowUpRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
            <div className="relative transition-transform duration-700 ease-out motion-safe:group-hover:-translate-y-1.5">
              <div style={{ transform: "perspective(1400px) rotateY(-8deg)" }}>
                <BrowserFrame host={hostOf(item.version.url)}>
                  <Shot
                    file={getCaptures(item.version.id).desktop}
                    alt={`Site du projet ${item.name}`}
                    sizes="(max-width: 1024px) 90vw, 620px"
                    fallbackLabel={item.name}
                  />
                </BrowserFrame>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
