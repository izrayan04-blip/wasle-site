"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Maximize2, Play, Shirt, X } from "lucide-react";
import type { ShowroomItem } from "@/content/showroom";
import { getCaptures } from "@/lib/captures";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { StatusTag } from "@/components/ui/Badge";
import { Kicker } from "@/components/ui/Kicker";
import { Button, buttonClass } from "@/components/ui/Button";
import { PhoneFrame, Shot } from "./Devices";
import { ScaledIframe } from "./ScaledFrame";
import { useShowroom } from "./LiveViewer";
import { featureIcons } from "./icons";

/**
 * Une application en scène : téléphone (capture, ou démo jouable sur place
 * sur ordinateur) + promesse, fonctionnalités, versions et accès à la démo.
 */
export function AppStage({ item, flip = false }: { item: ShowroomItem; flip?: boolean }) {
  const { open } = useShowroom();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);
  const version = item.versions[active];

  const select = (i: number) => {
    setActive(i);
    setLive(false);
  };

  return (
    <article id={item.slug} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2 lg:gap-20">
      {/* Téléphone */}
      <motion.div
        className={cn("relative py-6", flip && "lg:order-2")}
        initial={reduce ? false : { opacity: 0, y: 48, rotate: flip ? 2 : -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(110vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
          style={{ background: `radial-gradient(circle, ${item.accent}40 0%, transparent 60%)` }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(94vw,480px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-titanium/50"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(76vw,380px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-titanium/40"
        />

        <div className="relative mx-auto w-[min(70vw,290px)]">
          <PhoneFrame>
            {item.versions.length === 0 ? (
              <ComingSoon name={item.name} accent={item.accent} />
            ) : (
              item.versions.map((v, i) => (
                <div
                  key={v.id}
                  aria-hidden={i !== active}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-500",
                    i === active ? "opacity-100" : "opacity-0"
                  )}
                >
                  <Shot
                    file={getCaptures(v.id).mobile}
                    alt={`${item.name}, ${v.label} : écran d'accueil`}
                    sizes="290px"
                    fallbackLabel={item.name}
                    accent={item.accent}
                  />
                </div>
              ))
            )}

            {live && version && (
              <ScaledIframe
                src={version.url}
                title={`Démo en direct : ${item.name} (${version.label})`}
                view="mobile"
                className="z-10"
              />
            )}

            {version && !live && (
              <>
                {/* Ordinateur : la démo démarre dans le téléphone. */}
                {version.embeddable && (
                  <button
                    type="button"
                    onClick={() => setLive(true)}
                    className="group/play absolute inset-0 z-10 hidden flex-col items-center justify-center gap-3 bg-midnight/0 transition-colors duration-300 hover:bg-midnight/35 lg:flex"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-neon-cyan/60 bg-midnight/70 shadow-glow backdrop-blur transition-transform duration-300 group-hover/play:scale-110">
                      <Play aria-hidden className="ml-1 h-7 w-7 fill-neon-cyan text-neon-cyan" />
                    </span>
                    <span className="rounded-pill bg-midnight/80 px-3.5 py-1.5 text-xs font-medium text-arctic-white backdrop-blur">
                      Essayer ici
                    </span>
                  </button>
                )}
                {/* Mobile (ou site non intégrable) : visionneuse plein écran. */}
                <button
                  type="button"
                  onClick={() => open(version.id)}
                  aria-label={`Ouvrir la démo de ${item.name}`}
                  className={cn("absolute inset-0 z-10", version.embeddable && "lg:hidden")}
                />
              </>
            )}
          </PhoneFrame>

          {version && (
            <div className="absolute -top-3 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap">
              <StatusTag status={version.status} />
            </div>
          )}
        </div>

        {live && version && (
          <div className="relative mt-5 flex items-center justify-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-pill border border-neon-cyan/40 bg-midnight/70 px-3 py-1.5 text-xs text-arctic-white">
              <span aria-hidden className="h-2 w-2 rounded-full bg-neon-cyan shadow-glow" />
              En direct
            </span>
            <button
              type="button"
              onClick={() => open(version.id)}
              className="inline-flex items-center gap-1.5 rounded-pill border border-titanium px-3 py-1.5 text-xs text-mist transition-colors hover:border-neon-cyan/60 hover:text-arctic-white"
            >
              <Maximize2 aria-hidden className="h-3.5 w-3.5" /> Plein écran
            </button>
            <button
              type="button"
              onClick={() => setLive(false)}
              className="inline-flex items-center gap-1.5 rounded-pill border border-titanium px-3 py-1.5 text-xs text-mist transition-colors hover:border-neon-cyan/60 hover:text-arctic-white"
            >
              <X aria-hidden className="h-3.5 w-3.5" /> Quitter
            </button>
          </div>
        )}
      </motion.div>

      {/* Présentation */}
      <motion.div
        className={cn(flip && "lg:order-1")}
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
      >
        <Kicker>{item.audience}</Kicker>
        <h3 className="mt-4 font-display text-3xl font-bold leading-tight text-arctic-white sm:text-4xl">
          {item.name}
        </h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-mist">{item.tagline}</p>

        {item.features.length > 0 && (
          <ul className="mt-8 space-y-3">
            {item.features.map((f) => {
              const Icon = featureIcons[f.icon];
              return (
                <li key={f.label} className="flex items-center gap-3 text-arctic-white">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-md border border-titanium bg-midnight/60 text-neon-cyan">
                    <Icon aria-hidden className="h-[18px] w-[18px]" />
                  </span>
                  {f.label}
                </li>
              );
            })}
          </ul>
        )}

        {item.inDevelopment && (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {item.status && <StatusTag status={item.status} />}
            <span className="inline-flex items-center gap-1.5 rounded-pill border border-mission-amber/50 bg-midnight/60 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-wider text-mission-amber">
              En développement
            </span>
          </div>
        )}

        {item.versions.length > 1 && (
          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.16em] text-mist">Versions en ligne</p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={`Versions de ${item.name}`}>
              {item.versions.map((v, i) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => select(i)}
                  className={cn(
                    "rounded-pill border px-4 py-2 text-sm transition-colors",
                    i === active
                      ? "border-neon-cyan/60 bg-neon-cyan/10 text-arctic-white"
                      : "border-titanium text-mist hover:border-neon-cyan/40 hover:text-arctic-white"
                  )}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-9 flex flex-wrap gap-3">
          {version ? (
            <>
              <Button size="lg" onClick={() => open(version.id)}>
                {version.embeddable ? "Tester en direct" : "Voir l'aperçu"}
                <Play aria-hidden className="h-4 w-4 fill-current" />
              </Button>
              <a
                href={version.url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("secondary", "lg")}
              >
                Ouvrir le site <ArrowUpRight aria-hidden className="h-4 w-4" />
              </a>
            </>
          ) : (
            <Button size="lg" href={`/contact?projet=${item.slug}`}>
              En parler avec nous <ArrowUpRight aria-hidden className="h-5 w-5" />
            </Button>
          )}
        </div>
      </motion.div>
    </article>
  );
}

function ComingSoon({ name, accent }: { name: string; accent: string }) {
  return (
    <div
      className="relative flex h-full flex-col items-center justify-center gap-5 bg-deep-navy px-6 text-center"
      style={{ backgroundImage: `radial-gradient(circle at 50% 40%, ${accent}26, transparent 60%)` }}
    >
      <div aria-hidden className="grid-bg-fine absolute inset-0" />
      <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-neon-cyan/40 bg-midnight/70 shadow-glow">
        <Shirt aria-hidden className="h-8 w-8 text-neon-cyan" />
      </span>
      <p className="relative font-display text-sm font-semibold tracking-[0.12em] text-arctic-white">{name}</p>
      <span className="relative rounded-pill border border-mission-amber/50 px-3 py-1 text-[0.65rem] uppercase tracking-wider text-mission-amber">
        En développement
      </span>
    </div>
  );
}
