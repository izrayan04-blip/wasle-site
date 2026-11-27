"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowUpRight, Check, Info, Link2, Loader2, Monitor, Smartphone, X } from "lucide-react";
import { hostOf, type LiveVersion, type Viewport } from "@/content/showroom";
import { formatCaptureDate, getCaptures } from "@/lib/captures";
import { BrowserFrame, PhoneFrame } from "./Devices";
import { IFRAME_PROPS } from "./ScaledFrame";
import { cn } from "@/lib/utils";

/** Un projet tel que la visionneuse le présente (une ou plusieurs versions en ligne). */
export type ViewerGroup = {
  name: string;
  audience: string;
  versions: LiveVersion[];
};

type ShowroomContextValue = { open: (versionId: string) => void };
const ShowroomContext = createContext<ShowroomContextValue | null>(null);

export function useShowroom(): ShowroomContextValue {
  const ctx = useContext(ShowroomContext);
  if (!ctx) throw new Error("useShowroom() doit être utilisé dans <ShowroomProvider>.");
  return ctx;
}

const HASH = "demo-";

function versionFromHash(): string | null {
  const h = window.location.hash.slice(1);
  return h.startsWith(HASH) ? decodeURIComponent(h.slice(HASH.length)) : null;
}

/**
 * Fournit la visionneuse « démo en direct » à la page.
 * L'URL porte la démo ouverte (#demo-<id>) : lien partageable, bouton Retour qui ferme.
 */
export function ShowroomProvider({ groups, children }: { groups: ViewerGroup[]; children: ReactNode }) {
  const [current, setCurrent] = useState<string | null>(null);
  const pushed = useRef(false);
  const returnFocus = useRef<HTMLElement | null>(null);

  const byVersion = useMemo(() => {
    const map = new Map<string, ViewerGroup>();
    for (const g of groups) for (const v of g.versions) map.set(v.id, g);
    return map;
  }, [groups]);

  useEffect(() => {
    const sync = () => {
      const id = versionFromHash();
      if (id && byVersion.has(id)) {
        setCurrent(id);
      } else {
        pushed.current = false;
        setCurrent(null);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [byVersion]);

  const open = useCallback((id: string) => {
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (versionFromHash() === id) {
      setCurrent(id);
      return;
    }
    pushed.current = true;
    window.location.hash = HASH + id;
  }, []);

  const close = useCallback(() => {
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
    } else {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
      setCurrent(null);
    }
    const el = returnFocus.current;
    window.setTimeout(() => el?.focus({ preventScroll: true }), 60);
  }, []);

  const switchVersion = useCallback((id: string) => {
    window.history.replaceState(window.history.state, "", `#${HASH}${id}`);
    setCurrent(id);
  }, []);

  const group = current ? byVersion.get(current) : undefined;
  const ctx = useMemo(() => ({ open }), [open]);

  return (
    <ShowroomContext.Provider value={ctx}>
      {children}
      {group && current && (
        <LiveViewer group={group} versionId={current} onClose={close} onSwitch={switchVersion} />
      )}
    </ShowroomContext.Provider>
  );
}

/** Bouton qui ouvre une démo dans la visionneuse. */
export function OpenDemoButton({
  version,
  className,
  children,
}: {
  version: LiveVersion;
  className?: string;
  children: ReactNode;
}) {
  const { open } = useShowroom();
  return (
    <button type="button" onClick={() => open(version.id)} className={className}>
      {children}
    </button>
  );
}

// ------------------------------------------------------------------ visionneuse

function useMediaQuery(query: string): boolean {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatch(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return match;
}

const NOTICES: Record<string, string> = {
  "Réalisation client":
    "Site réel du client : naviguez librement, sans valider de commande, de réservation ni de formulaire.",
  "Démonstration": "Démo : les données sont fictives, testez librement.",
};

const FRAME = {
  // PhoneFrame → écran ≈ 390×844 ; BrowserFrame → écran 1280×800 + barre d'adresse.
  mobile: { width: 420, height: 876 },
  desktop: { width: 1282, height: 841 },
} as const;

const focusableSelector =
  'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

function LiveViewer({
  group,
  versionId,
  onClose,
  onSwitch,
}: {
  group: ViewerGroup;
  versionId: string;
  onClose: () => void;
  onSwitch: (id: string) => void;
}) {
  const version = group.versions.find((v) => v.id === versionId) ?? group.versions[0];
  const captures = getCaptures(version.id);
  const small = useMediaQuery("(max-width: 639px)");
  const [preferred, setPreferred] = useState<Viewport>(version.view);
  const view: Viewport = small ? "mobile" : preferred;

  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  const [copied, setCopied] = useState(false);
  const [stage, setStage] = useState({ w: 0, h: 0 });

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => setPreferred(version.view), [version.id, version.view]);

  // Nouvelle source : on réaffiche l'état de connexion.
  useEffect(() => {
    setLoaded(false);
    setSlow(false);
    const t = window.setTimeout(() => setSlow(true), 15000);
    return () => window.clearTimeout(t);
  }, [version.url, view]);

  // Modale : page inerte derrière, défilement bloqué, Échap pour fermer.
  useEffect(() => {
    const background = ["contenu", "site-header", "site-footer"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    background.forEach((el) => el.setAttribute("inert", ""));
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector)).filter(
        (el) => el.offsetParent !== null
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      background.forEach((el) => el.removeAttribute("inert"));
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) =>
      setStage({ w: entry.contentRect.width, h: entry.contentRect.height })
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const copyLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}#${HASH}${version.id}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copiez ce lien :", link);
    }
  };

  const host = hostOf(version.url);
  const notice = NOTICES[version.status];
  const capturedOn = formatCaptureDate(captures.capturedAt);
  const poster = view === "mobile" ? captures.mobile : captures.desktop;
  const fallbackShot = view === "desktop" ? captures.full ?? captures.desktop : captures.mobile;
  const frame = FRAME[view];
  const scale =
    stage.w && stage.h ? Math.min(1, (stage.w - 32) / frame.width, (stage.h - 32) / frame.height) : 0;
  const iframeTitle = `Démo en direct : ${group.name}${group.versions.length > 1 ? ` (${version.label})` : ""}`;

  // Écran de la démo : iframe en direct, ou aperçu défilable si le site refuse l'intégration.
  const screen = version.embeddable ? (
    <>
      <iframe
        key={`${version.id}-${view}`}
        src={version.url}
        title={iframeTitle}
        onLoad={() => setLoaded(true)}
        className="absolute inset-0 h-full w-full border-0 bg-white"
        {...IFRAME_PROPS}
      />
      {!loaded && (
        <div className="absolute inset-0">
          {poster && (
            <Image src={poster.src} alt="" fill sizes="50vw" className="object-cover object-top blur-sm" />
          )}
          <div className="absolute inset-0 bg-midnight/80" />
          <div className="relative flex h-full flex-col items-center justify-center gap-4 text-center">
            <Loader2 aria-hidden className="h-8 w-8 animate-spin text-neon-cyan" />
            <p className="px-6 text-sm text-arctic-white" role="status">
              {slow ? "La démo met du temps à répondre." : "Connexion à la démo…"}
            </p>
            {slow && (
              <a
                href={version.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-pill border border-neon-cyan/50 px-4 py-2 text-sm text-arctic-white hover:border-neon-cyan"
              >
                Ouvrir dans un nouvel onglet <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      )}
    </>
  ) : (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain bg-midnight" tabIndex={0} aria-label={`Aperçu de ${group.name}`}>
      {fallbackShot && (
        <Image
          src={fallbackShot.src}
          width={fallbackShot.width}
          height={fallbackShot.height}
          alt={`Capture de ${group.name}`}
          sizes="(max-width: 640px) 100vw, 1280px"
          className="h-auto w-full"
        />
      )}
      <div className="sticky bottom-4 flex justify-center px-4 pb-4">
        <a
          href={version.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-pill bg-electric-blue px-5 py-3 text-sm font-semibold text-midnight shadow-glow transition-colors hover:bg-neon-cyan"
        >
          Ouvrir le site <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );

  const content = (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-title"
      className="viewer-in fixed inset-0 z-[120] flex flex-col bg-midnight/95 backdrop-blur-xl"
    >
      {/* Barre de commandes */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-titanium/70 bg-deep-navy/80 px-3 py-2.5 sm:px-5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.7rem] uppercase tracking-[0.16em] text-mist">{group.audience}</p>
          <h2 id="viewer-title" className="truncate font-display text-base font-semibold text-arctic-white sm:text-lg">
            {group.name}
          </h2>
        </div>

        {!small && version.embeddable && (
          <div className="flex rounded-pill border border-titanium p-1" role="group" aria-label="Format d'affichage">
            {(["mobile", "desktop"] as const).map((v) => {
              const Icon = v === "mobile" ? Smartphone : Monitor;
              const active = view === v;
              return (
                <button
                  key={v}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPreferred(v)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-xs transition-colors",
                    active ? "bg-electric-blue/15 text-arctic-white" : "text-mist hover:text-arctic-white"
                  )}
                >
                  <Icon aria-hidden className="h-4 w-4" />
                  {v === "mobile" ? "Mobile" : "Ordinateur"}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex h-10 items-center gap-1.5 rounded-pill border border-titanium px-3 text-xs text-mist transition-colors hover:border-neon-cyan/60 hover:text-arctic-white"
          >
            {copied ? <Check aria-hidden className="h-4 w-4 text-neon-cyan" /> : <Link2 aria-hidden className="h-4 w-4" />}
            <span className="hidden md:inline">{copied ? "Lien copié" : "Copier le lien"}</span>
            <span className="sr-only md:hidden">{copied ? "Lien copié" : "Copier le lien de cette démo"}</span>
          </button>
          <a
            href={version.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 rounded-pill border border-titanium px-3 text-xs text-mist transition-colors hover:border-neon-cyan/60 hover:text-arctic-white"
          >
            <ArrowUpRight aria-hidden className="h-4 w-4" />
            <span className="hidden md:inline">Nouvel onglet</span>
            <span className="sr-only md:hidden">Ouvrir dans un nouvel onglet</span>
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer la démo"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-titanium text-arctic-white transition-colors hover:border-neon-cyan hover:text-neon-cyan"
          >
            <X aria-hidden className="h-5 w-5" />
          </button>
        </div>

        {group.versions.length > 1 && (
          <div className="flex w-full flex-wrap gap-2" role="group" aria-label="Version affichée">
            {group.versions.map((v) => {
              const active = v.id === version.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSwitch(v.id)}
                  className={cn(
                    "rounded-pill border px-3.5 py-1.5 text-xs transition-colors",
                    active
                      ? "border-neon-cyan/60 bg-neon-cyan/10 text-arctic-white"
                      : "border-titanium text-mist hover:border-neon-cyan/40 hover:text-arctic-white"
                  )}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Scène */}
      <div ref={stageRef} className="relative flex flex-1 items-center justify-center overflow-hidden">
        {small ? (
          <div className="absolute inset-0">{screen}</div>
        ) : (
          scale > 0 && (
            <div style={{ width: frame.width * scale, height: frame.height * scale }}>
              <div
                className="origin-top-left"
                style={{ width: frame.width, transform: `scale(${scale})` }}
              >
                {view === "mobile" ? (
                  <PhoneFrame>{screen}</PhoneFrame>
                ) : (
                  <BrowserFrame host={host}>{screen}</BrowserFrame>
                )}
              </div>
            </div>
          )
        )}
      </div>

      {/* État */}
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 border-t border-titanium/60 px-4 py-2 text-center text-xs text-mist">
        <span className="inline-flex items-center gap-2">
          {version.embeddable ? (
            <>
              <span aria-hidden className="h-2 w-2 rounded-full bg-neon-cyan shadow-glow" />
              En direct · {host}
            </>
          ) : (
            <>
              <span aria-hidden className="h-2 w-2 rounded-full bg-graphite" />
              Aperçu{capturedOn ? ` du ${capturedOn}` : ""} · ce site s&apos;ouvre dans un nouvel onglet
            </>
          )}
        </span>
        {notice && (
          <span className="inline-flex items-center gap-1.5">
            <Info aria-hidden className="h-3.5 w-3.5 text-neon-cyan" />
            {notice}
          </span>
        )}
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
