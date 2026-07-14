"use client";

import type React from "react";
import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ArrowRight, RotateCcw, ArrowUpRight } from "lucide-react";
import { recruitmentProfiles, type RecruitmentProfileId } from "@/content/recruitment-profiles";
import { applyProfile } from "./applyProfile";

export function ProfileSelector() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [active, setActive] = useState<RecruitmentProfileId | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries, obs) => entries.forEach((e) => { if (e.isIntersecting) { setRevealed(true); obs.disconnect(); } }),
      { threshold: 0.3 }
    );
    io.observe(el);
    // présélection via ?profil=
    const p = new URLSearchParams(window.location.search).get("profil");
    if (p && recruitmentProfiles.some((x) => x.id === p)) {
      setRevealed(true);
      setActive(p as RecruitmentProfileId);
    }
    return () => io.disconnect();
  }, []);

  const select = useCallback((id: RecruitmentProfileId) => {
    setActive(id);
    const url = new URL(window.location.href);
    url.searchParams.set("profil", id);
    window.history.replaceState(null, "", url.toString());
  }, []);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const cards = Array.from(stageRef.current?.querySelectorAll<HTMLDivElement>('[role="tab"]') ?? []);
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); cards[(i + 1) % cards.length]?.focus(); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); cards[(i - 1 + cards.length) % cards.length]?.focus(); }
    else if (e.key === "Home") { e.preventDefault(); cards[0]?.focus(); }
    else if (e.key === "End") { e.preventDefault(); cards[cards.length - 1]?.focus(); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(recruitmentProfiles[i].id); }
  };

  const activeProfile = recruitmentProfiles.find((p) => p.id === active) ?? null;

  return (
    <div ref={stageRef} className={`rec-stage ${revealed ? "revealed" : ""}`}>
      <div className="rec-rays" aria-hidden="true" />
      <div className="rec-burst" aria-hidden="true" />

      <div className="rec-cards" role="tablist" aria-label="Univers de profils WASLE">
        {recruitmentProfiles.map((p, i) => {
          const isActive = active === p.id;
          return (
            <div
              key={p.id}
              role="tab"
              id={`rec-tab-${p.id}`}
              aria-selected={isActive}
              aria-controls="rec-detail"
              tabIndex={isActive || (active === null && i === 0) ? 0 : -1}
              className={`rec-pcard ${isActive ? "active" : ""}`}
              style={{ "--accent": p.accent } as React.CSSProperties}
              onClick={() => select(p.id)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <div className="rec-inner">
                <div className="rec-face rec-back" aria-hidden="true">
                  <svg width="60" height="52" viewBox="0 0 64 56" fill="none">
                    <path d="M8 12 L20 44 L32 20 L44 44 L56 12" stroke={p.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M16 20 L28 44 L40 20" stroke={p.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
                  </svg>
                </div>
                <div className="rec-face rec-front">
                  <div className="rec-avatar">
                    <Image src={p.avatarSrc} alt={p.avatarAlt} fill sizes="(max-width:520px) 90vw, (max-width:1024px) 45vw, 22vw" style={{ objectFit: "cover", objectPosition: "50% 6%" }} />
                    <span className="rec-shine" aria-hidden="true" />
                    <span className="rec-spark" style={{ left: "24%", top: "30%" }} aria-hidden="true" />
                    <span className="rec-spark" style={{ left: "74%", top: "40%", animationDelay: ".6s" }} aria-hidden="true" />
                    <span className="rec-spark" style={{ left: "60%", top: "18%", animationDelay: "1.1s" }} aria-hidden="true" />
                  </div>
                  <div className="rec-pname">{p.label}</div>
                  <div className="rec-psign">{p.shortSignature}</div>
                  <div className="rec-pexplore">Explorer le profil <ArrowRight className="h-3.5 w-3.5" /></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        className={`rec-detail glass-strong ${activeProfile ? "open" : ""}`}
        id="rec-detail"
        role="tabpanel"
        aria-labelledby={activeProfile ? `rec-tab-${activeProfile.id}` : undefined}
        aria-live="polite"
        style={activeProfile ? ({ "--accent": activeProfile.accent } as React.CSSProperties) : undefined}
      >
        {activeProfile && (
          <div className="rec-detail-inner">
            <div className="relative">
              <div className="relative aspect-[941/1672] w-full max-w-[220px] overflow-hidden rounded-lg border" style={{ borderColor: activeProfile.accent + "66" }}>
                <Image src={activeProfile.avatarSrc} alt={activeProfile.avatarAlt} fill sizes="220px" style={{ objectFit: "cover" }} />
              </div>
            </div>

            <div>
              <p className="font-display text-xs tracking-[0.14em]" style={{ color: activeProfile.accent }}>{activeProfile.code}</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-wide text-arctic-white">{activeProfile.label}</h3>
              <p className="mt-3 text-arctic-white">{activeProfile.shortSignature}</p>
              <p className="mt-3 text-sm leading-relaxed text-mist">{activeProfile.description}</p>

              <p className="mt-6 font-display text-[0.66rem] uppercase tracking-widest text-graphite">Rôles associés</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {activeProfile.roles.map((r) => (
                  <li key={r} className="flex items-start gap-2 text-sm text-mist">
                    <span className="mt-2 h-1 w-1 flex-none rounded-full" style={{ background: activeProfile.accent }} />{r}
                  </li>
                ))}
              </ul>

              <p className="mt-6 font-display text-[0.66rem] uppercase tracking-widest text-graphite">Qualités recherchées</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeProfile.qualities.map((q) => (
                  <span key={q} className="rounded-md border border-titanium/80 bg-white/[0.02] px-2.5 py-1 text-xs text-mist">{q}</span>
                ))}
              </div>
            </div>

            <div className="self-start rounded-lg border p-6" style={{ borderColor: activeProfile.accent + "55", background: `radial-gradient(circle at 50% 0%, ${activeProfile.accent}1f, rgba(12,17,26,.7))` }}>
              <p className="font-display text-[0.66rem] uppercase tracking-widest" style={{ color: activeProfile.accent }}>Ce profil vous ressemble ?</p>
              <p className="mt-3 text-sm text-mist">{activeProfile.identification}</p>
              <button
                type="button"
                onClick={() => applyProfile(activeProfile.id)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-pill px-6 py-3 text-sm font-semibold text-midnight transition-all"
                style={{ background: activeProfile.accent, boxShadow: `0 0 24px ${activeProfile.accent}66` }}
              >
                Postuler avec ce profil <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => { setActive(null); const u = new URL(window.location.href); u.searchParams.delete("profil"); window.history.replaceState(null, "", u.pathname); }}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 font-display text-[0.7rem] uppercase tracking-wider text-mist transition-colors hover:text-arctic-white"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Voir les autres profils
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
