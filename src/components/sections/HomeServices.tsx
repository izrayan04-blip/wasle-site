import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Images, Layers, Play, Type } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/motion/Reveal";
import { BrowserFrame, PhoneFrame, Shot } from "@/components/showroom/Devices";
import { allVersions, hostOf } from "@/content/showroom";
import { services } from "@/content/services";
import { getCaptures } from "@/lib/captures";
import { cn } from "@/lib/utils";

type Service = (typeof services)[number];

/** Sites réels (captures du jour) pour illustrer l'offre web. */
function SiteShot({ id, sizes }: { id: string; sizes: string }) {
  const found = allVersions().find((v) => v.version.id === id);
  return (
    <BrowserFrame host={found ? hostOf(found.version.url) : id}>
      <Shot file={getCaptures(id).desktop} alt="" sizes={sizes} fallbackLabel={found?.item.name ?? id} />
    </BrowserFrame>
  );
}

function WebVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-[64%]">
        <div className="absolute -left-[20%] top-[12%] w-[80%] -rotate-[7deg] opacity-60 transition-transform duration-700 ease-out motion-safe:group-hover:-translate-x-3 motion-safe:group-hover:-rotate-[10deg]">
          <SiteShot id="fiducia-consulting" sizes="300px" />
        </div>
        <div className="absolute -right-[20%] top-[4%] w-[80%] rotate-[7deg] opacity-60 transition-transform duration-700 ease-out motion-safe:group-hover:translate-x-3 motion-safe:group-hover:rotate-[10deg]">
          <SiteShot id="maison-villette" sizes="300px" />
        </div>
        <div className="relative z-10 transition-transform duration-700 ease-out motion-safe:group-hover:-translate-y-2">
          <SiteShot id="reno-mix" sizes="(max-width: 1024px) 60vw, 360px" />
        </div>
      </div>
    </div>
  );
}

/** Illustration abstraite des formats (aucun faux contenu client, aucun chiffre). */
const FORMATS = [
  { label: "Reels", pos: "left-[10%] top-[22%] motion-safe:group-hover:-translate-x-2" },
  { label: "Carrousels", pos: "right-[8%] top-[40%] motion-safe:group-hover:translate-x-2" },
  { label: "Stories", pos: "left-[14%] bottom-[16%] motion-safe:group-hover:-translate-y-2" },
];

function ContentVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-[30%] min-w-[132px] translate-y-[14%] transition-transform duration-700 ease-out motion-safe:group-hover:translate-y-[10%]">
        <PhoneFrame>
          <div className="flex h-full flex-col gap-[4%] bg-midnight p-[7%] pt-[17%]">
            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-gradient-to-br from-neon-cyan to-electric-blue" />
              <span className="h-1.5 w-1/2 rounded-full bg-titanium" />
            </div>
            <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-md bg-[linear-gradient(150deg,#00B6FF_0%,#0F1624_72%)]">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-midnight/50">
                <Play className="ml-0.5 h-4 w-4 fill-current text-arctic-white" />
              </span>
            </div>
            <div className="grid grid-cols-3 gap-[6%]">
              {[Images, Layers, Type].map((Icon, i) => (
                <span key={i} className="grid aspect-square place-items-center rounded bg-titanium/70">
                  <Icon className="h-1/2 w-1/2 text-neon-cyan" />
                </span>
              ))}
            </div>
          </div>
        </PhoneFrame>
      </div>
      {FORMATS.map((f) => (
        <span
          key={f.label}
          className={cn(
            "absolute rounded-pill border border-neon-cyan/40 bg-midnight/85 px-3 py-1.5 text-xs text-arctic-white transition-transform duration-700 ease-out",
            f.pos
          )}
        >
          {f.label}
        </span>
      ))}
    </div>
  );
}

function Tile({ s, visual }: { s: Service; visual: ReactNode }) {
  return (
    <article
      id={s.id}
      className="group relative h-full scroll-mt-28 overflow-hidden rounded-2xl border border-titanium/80 bg-deep-navy/60 transition-colors duration-500 hover:border-neon-cyan/50"
    >
      <div aria-hidden className="relative aspect-[16/11] overflow-hidden border-b border-titanium/60 bg-midnight">
        <div className="grid-bg-fine absolute inset-0 opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-midnight to-transparent" />
        {visual}
      </div>
      <div className="p-7 sm:p-9">
        <h3 className="font-display text-xl font-semibold text-arctic-white sm:text-2xl">{s.title}</h3>
        <p className="mt-3 max-w-md text-mist">{s.intro}</p>
        <Link
          href={s.cta.href}
          className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-neon-cyan transition-colors hover:text-arctic-white"
        >
          {s.cta.label}
          <ArrowUpRight aria-hidden className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

/** Les deux services (remplace l'ancienne page Services). */
export function HomeServices() {
  return (
    <section id="services" aria-labelledby="ce-quon-fait" className="relative scroll-mt-24 py-24 sm:py-28">
      <Container>
        <Reveal>
          <Kicker>Services</Kicker>
          <h2 id="ce-quon-fait" className="mt-4 font-display text-4xl font-bold text-arctic-white sm:text-5xl">
            Ce qu&apos;on fait.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1} className="h-full">
              <Tile s={s} visual={s.id === "sites-landing-pages" ? <WebVisual /> : <ContentVisual />} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
