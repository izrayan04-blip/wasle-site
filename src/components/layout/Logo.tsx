import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Géométrie officielle de la marque « W » (repère 64 × 56).
 * Partagée par le logo et l'intro animée : une seule source de vérité.
 */
export const MARK_STROKES = [
  { d: "M8 12 L20 44 L32 20 L44 44 L56 12", stroke: "#F5F7FA", opacity: 1 },
  { d: "M16 20 L28 44 L40 20", stroke: "#00B6FF", opacity: 0.9 },
] as const;

export const MARK_NODES = [
  { cx: 8, cy: 12, r: 3.4, fill: "#F5F7FA" },
  { cx: 56, cy: 12, r: 3.4, fill: "#F5F7FA" },
  { cx: 20, cy: 44, r: 3.4, fill: "#00E5FF" },
  { cx: 44, cy: 44, r: 3.4, fill: "#00B6FF" },
  { cx: 32, cy: 20, r: 3.4, fill: "#00E5FF" },
  { cx: 28, cy: 44, r: 2.6, fill: "#F5F7FA" },
  { cx: 40, cy: 20, r: 2.2, fill: "#00B6FF" },
  { cx: 16, cy: 20, r: 2.2, fill: "#F5F7FA" },
] as const;

/**
 * Logo WASLE vectoriel — marque "W" à nœuds connectés + wordmark.
 * Net à toute taille, fidèle à la charte (blanc + cyan, "E" à barres).
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 56" className={className} aria-hidden="true" fill="none">
      {/* branches du W */}
      {MARK_STROKES.map((s) => (
        <path
          key={s.d}
          d={s.d}
          stroke={s.stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={s.opacity === 1 ? undefined : s.opacity}
        />
      ))}
      {/* nœuds */}
      {MARK_NODES.map((n) => (
        <circle key={`${n.cx}-${n.cy}`} cx={n.cx} cy={n.cy} r={n.r} fill={n.fill} />
      ))}
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 font-display text-2xl font-bold tracking-[0.14em] text-arctic-white", className)}>
      WASL
      <span className="ml-0.5 inline-flex flex-col justify-center gap-[3px]" aria-hidden="true">
        <span className="block h-[2.5px] w-[15px] bg-arctic-white" />
        <span className="block h-[2.5px] w-[15px] bg-arctic-white" />
        <span className="block h-[2.5px] w-[15px] bg-neon-cyan shadow-glow" />
      </span>
      <span className="sr-only">E</span>
    </span>
  );
}

export function Logo({ className = "", showWordmark = true }: { className?: string; showWordmark?: boolean }) {
  return (
    <Link href="/" aria-label="WASLE — accueil" className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-8 w-9" />
      {showWordmark && <Wordmark />}
    </Link>
  );
}
