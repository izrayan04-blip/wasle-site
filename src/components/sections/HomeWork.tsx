"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { BrowserFrame, PhoneFrame, Shot } from "@/components/showroom/Devices";
import { allVersions, hostOf, showroomCategories } from "@/content/showroom";
import { getCaptures, type CaptureFile } from "@/lib/captures";
import { cn } from "@/lib/utils";

type Card = { id: string; phone: boolean; file: CaptureFile; host: string; title: string; sub: string; status: string };

/** Ordre d'affichage, comme la page Réalisations : e-commerce, applications, puis sites vitrines. */
const ORDER = [
  "helmoto",
  "4less",
  "fadedbylo",
  "crousty-house",
  "night-burger",
  "gemvalue",
  "no-waiter",
  "reno-mix",
  "maison-villette",
  "fiducia-consulting",
];

function rank(id: string) {
  const i = ORDER.indexOf(id);
  return i === -1 ? ORDER.length : i;
}

const categoryLabel = (id: string) => showroomCategories.find((c) => c.id === id)?.label ?? "";

/** Seuls les projets dont la capture est à jour apparaissent (une démo en panne n'en a pas). */
const CARDS: Card[] = allVersions()
  .flatMap(({ item, version }) => {
    const shots = getCaptures(version.id);
    const phone = version.view === "mobile";
    const file = phone ? shots.mobile : shots.desktop;
    if (!file) return [];
    const title = /^(Site|Boutique)$/.test(version.label) ? item.name : version.label;
    return [
      {
        id: version.id,
        phone,
        file,
        host: hostOf(version.url),
        title,
        sub: title === item.name ? categoryLabel(item.category) : item.name,
        status: version.status,
      },
    ];
  })
  .sort((a, b) => rank(a.id) - rank(b.id));

/**
 * « Déjà en ligne » : sur ordinateur, le bandeau défile à l'horizontale pendant
 * le scroll ; sur mobile (ou mouvement réduit), on le fait glisser au doigt.
 */
export function HomeWork() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLUListElement>(null);
  const [shift, setShift] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const measure = () => {
      const row = rowRef.current;
      const vp = viewportRef.current;
      if (!row || !vp) return;
      const distance = Math.max(0, row.scrollWidth - vp.clientWidth);
      setShift(distance);
      setPinned(!reduce && mq.matches && distance > 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (rowRef.current) ro.observe(rowRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
    };
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useMotionValue(0);
  const bar = useMotionValue(0);
  const apply = (p: number) => {
    x.set(pinned ? -p * shift : 0);
    bar.set(pinned ? p : 0);
  };
  useMotionValueEvent(scrollYProgress, "change", apply);
  useEffect(() => apply(scrollYProgress.get()));

  // Au clavier, une carte qui reçoit le focus est ramenée à l'écran.
  const onCardFocus = (e: React.FocusEvent<HTMLAnchorElement>) => {
    const section = sectionRef.current;
    const vp = viewportRef.current;
    if (!pinned || !section || !vp || shift === 0) return;
    const card = e.currentTarget;
    const wanted = card.offsetLeft + card.offsetWidth / 2 - vp.clientWidth / 2;
    const p = Math.min(1, Math.max(0, wanted / shift));
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + p * (section.offsetHeight - window.innerHeight) });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="deja-en-ligne"
      className="relative border-t border-titanium/40"
      style={pinned ? { height: `calc(100svh + ${Math.round(shift * 0.7)}px)` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden" : "py-20 sm:py-24"}>
        <Container className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker>Réalisations</Kicker>
            <h2 id="deja-en-ligne" className="mt-4 font-display text-4xl font-bold text-arctic-white sm:text-5xl">
              Déjà en ligne.
            </h2>
            <p className="mt-4 text-mist">Des projets réels, à tester en direct.</p>
          </div>
          <Link
            href="/realisations"
            className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-neon-cyan hover:text-arctic-white"
          >
            Toutes les réalisations
            <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Container>

        <div
          ref={viewportRef}
          // `relative` : les libellés masqués (sr-only, en absolu) restent dans le bandeau
          // au lieu d'élargir la page.
          className={cn(
            "relative mt-10 lg:mt-12",
            pinned ? "overflow-x-clip" : "no-scrollbar snap-x snap-mandatory overflow-x-auto pb-2"
          )}
        >
          <motion.ul
            ref={rowRef}
            style={{ x }}
            className="flex w-max items-end gap-5 px-4 sm:gap-7 sm:px-6 lg:px-[max(2rem,calc((100vw-1200px)/2+2rem))]"
          >
            {CARDS.map((c) => (
              <li key={c.id} className="shrink-0 snap-start scroll-ml-4">
                <Link
                  href={`/realisations#demo-${c.id}`}
                  onFocus={onCardFocus}
                  className={cn(
                    "group block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-cyan",
                    c.phone ? "w-[128px] sm:w-[150px] lg:w-[176px]" : "w-[340px] sm:w-[440px] lg:w-[525px]"
                  )}
                >
                  <div className="transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-2">
                    {c.phone ? (
                      <PhoneFrame className="transition-shadow duration-500 group-hover:shadow-[0_30px_80px_-20px_rgba(0,229,255,0.35)]">
                        <Shot file={c.file} alt="" sizes="176px" fallbackLabel={c.title} />
                      </PhoneFrame>
                    ) : (
                      <BrowserFrame
                        host={c.host}
                        className="transition-shadow duration-500 group-hover:shadow-[0_30px_80px_-24px_rgba(0,229,255,0.35)]"
                      >
                        <Shot file={c.file} alt="" sizes="525px" fallbackLabel={c.title} />
                      </BrowserFrame>
                    )}
                  </div>
                  <p className="mt-4 font-display text-sm font-semibold text-arctic-white">{c.title}</p>
                  <p className="mt-1 text-xs text-mist">
                    {c.sub} · {c.status}
                    <span className="sr-only"> — tester la démo</span>
                  </p>
                </Link>
              </li>
            ))}
          </motion.ul>
        </div>

        {pinned && (
          <Container className="mt-10">
            <div aria-hidden className="h-px w-full bg-titanium/60">
              <motion.div className="h-px origin-left bg-neon-cyan shadow-glow" style={{ scaleX: bar }} />
            </div>
          </Container>
        )}
      </div>
    </section>
  );
}
