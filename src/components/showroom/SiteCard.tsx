"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { hostOf, type LiveVersion } from "@/content/showroom";
import { getCaptures } from "@/lib/captures";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { StatusTag } from "@/components/ui/Badge";
import { BrowserFrame, PhoneFrame, Shot } from "./Devices";
import { useShowroom } from "./LiveViewer";

type PreviewProps = {
  name: string;
  accent: string;
  version: LiveVersion;
  /** Visuel large (Store) : images plus nettes. */
  large?: boolean;
};

/**
 * Site présenté dans un navigateur. Au survol (ou au focus clavier), la page
 * complète défile dans l'écran ; la vue mobile est posée au premier plan.
 * À placer dans un parent `group/card`.
 */
export function SitePreview({ name, accent, version, large = false }: PreviewProps) {
  const { open } = useShowroom();
  const captures = getCaptures(version.id);
  // La page complète n'est chargée qu'au premier survol : rien de lourd sur mobile.
  const [wantFull, setWantFull] = useState(false);
  const [fullReady, setFullReady] = useState(false);
  const host = hostOf(version.url);

  return (
    <div
      className="relative pb-[9%] pr-[7%]"
      onPointerEnter={() => setWantFull(true)}
      onFocus={() => setWantFull(true)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[8%] rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover/card:opacity-100"
        style={{ background: `radial-gradient(circle, ${accent}55, transparent 65%)` }}
      />
      <button
        type="button"
        onClick={() => open(version.id)}
        aria-label={version.embeddable ? `Tester ${name} en direct` : `Voir l'aperçu de ${name}`}
        className="relative block w-full rounded-xl text-left transition-transform duration-500 ease-out group-hover/card:-translate-y-1"
      >
        <BrowserFrame host={host} className="transition-shadow duration-500 group-hover/card:shadow-[0_30px_90px_-20px_rgba(0,182,255,0.28)]">
          <Shot
            file={captures.desktop}
            alt={`${name} : page d'accueil`}
            sizes={large ? "(max-width: 1024px) 92vw, 720px" : "(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 380px"}
            fallbackLabel={name}
            accent={accent}
          />
          {wantFull && captures.full && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={captures.full.src}
              alt=""
              aria-hidden
              decoding="async"
              onLoad={() => setFullReady(true)}
              className={cn(
                "absolute inset-0 h-full w-full object-cover [object-position:50%_0%]",
                "[transition:object-position_.7s_ease-in-out,opacity_.5s_ease]",
                "group-hover/card:[object-position:50%_100%] group-hover/card:[transition:object-position_9s_ease-in-out,opacity_.5s_ease]",
                "group-focus-within/card:[object-position:50%_100%] group-focus-within/card:[transition:object-position_9s_ease-in-out,opacity_.5s_ease]",
                fullReady ? "opacity-100" : "opacity-0"
              )}
            />
          )}
          <span className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-midnight/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100 group-focus-within/card:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-pill bg-electric-blue px-4 py-2 text-sm font-semibold text-midnight shadow-glow">
              <Play aria-hidden className="h-4 w-4 fill-current" />
              {version.embeddable ? "Tester en direct" : "Voir l'aperçu"}
            </span>
          </span>
        </BrowserFrame>
      </button>

      {/* Vue mobile, au premier plan */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[22%] transition-transform duration-500 ease-out group-hover/card:-translate-y-2">
        <PhoneFrame className="shadow-[0_18px_40px_-10px_rgba(0,0,0,0.9)]">
          <Shot
            file={captures.mobile}
            alt=""
            sizes={large ? "160px" : "90px"}
            fallbackLabel=""
            accent={accent}
          />
        </PhoneFrame>
      </div>
    </div>
  );
}

type CardProps = PreviewProps & { audience: string; tagline: string; index?: number };

export function SiteCard({ name, audience, tagline, accent, version, index = 0 }: CardProps) {
  const { open } = useShowroom();
  const reduce = useReducedMotion();
  const host = hostOf(version.url);

  return (
    <motion.article
      className="group/card relative flex flex-col"
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: EASE, delay: (index % 3) * 0.08 }}
    >
      <SitePreview name={name} accent={accent} version={version} />

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-neon-cyan">{audience}</p>
          <StatusTag status={version.status} />
        </div>
        <h3 className="mt-2 font-display text-xl font-bold text-arctic-white">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-mist">{tagline}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <button
            type="button"
            onClick={() => open(version.id)}
            className="inline-flex items-center gap-1.5 font-medium text-arctic-white transition-colors hover:text-neon-cyan"
          >
            <Play aria-hidden className="h-3.5 w-3.5 fill-current text-neon-cyan" />
            {version.embeddable ? "Tester en direct" : "Voir l'aperçu"}
          </button>
          <a
            href={version.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-mist transition-colors hover:text-arctic-white"
          >
            {host} <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
