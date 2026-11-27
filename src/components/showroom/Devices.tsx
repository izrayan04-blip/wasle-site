import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Lock } from "lucide-react";
import type { CaptureFile } from "@/lib/captures";
import { cn } from "@/lib/utils";

/**
 * Cadres d'appareils (téléphone, navigateur) et images de capture.
 * Purement visuels : utilisables côté serveur comme côté client.
 */

export function PhoneFrame({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      style={style}
      className={cn(
        // 418×872 avec 14 px de bordure : l'écran fait exactement 390×844 (iPhone).
        "relative aspect-[418/872] w-full rounded-[13%/6%] border border-titanium/90 bg-[#05070b] p-[3.35%]",
        "shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8),inset_0_0_0_1px_rgba(255,255,255,0.04)]",
        className
      )}
    >
      <span aria-hidden className="absolute -left-[2px] top-[17%] h-[6%] w-[2px] rounded-l bg-titanium" />
      <span aria-hidden className="absolute -left-[2px] top-[25%] h-[9%] w-[2px] rounded-l bg-titanium" />
      <span aria-hidden className="absolute -right-[2px] top-[22%] h-[12%] w-[2px] rounded-r bg-titanium" />
      <div className="relative h-full w-full overflow-hidden rounded-[10.5%/4.9%] bg-midnight">
        {children}
        <span
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[1.3%] z-20 h-[3%] w-[29%] -translate-x-1/2 rounded-full bg-black/95"
        />
      </div>
    </div>
  );
}

export function BrowserFrame({
  host,
  children,
  className,
  screenClassName,
}: {
  host: string;
  children: ReactNode;
  className?: string;
  screenClassName?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-titanium/90 bg-[#0b0f16] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)]",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-titanium/70 bg-deep-navy px-3 py-2">
        <span aria-hidden className="flex flex-none gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-graphite/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-graphite/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-graphite/70" />
        </span>
        <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-midnight/80 px-3 py-1 text-[0.7rem] text-mist">
          <Lock aria-hidden className="h-3 w-3 flex-none text-neon-cyan/80" />
          <span className="truncate">{host}</span>
        </span>
        <span aria-hidden className="w-[42px] flex-none" />
      </div>
      <div className={cn("relative aspect-[16/10] overflow-hidden bg-midnight", screenClassName)}>{children}</div>
    </div>
  );
}

/** Capture d'écran (ou repli de marque si la capture n'existe pas encore). */
export function Shot({
  file,
  alt,
  sizes,
  className,
  priority,
  fallbackLabel,
  accent,
}: {
  file?: CaptureFile;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  fallbackLabel: string;
  accent?: string;
}) {
  if (!file) return <ShotFallback label={fallbackLabel} accent={accent} />;
  return (
    <Image
      src={file.src}
      width={file.width}
      height={file.height}
      alt={alt}
      sizes={sizes}
      priority={priority}
      className={cn("h-full w-full object-cover object-top", className)}
    />
  );
}

export function ShotFallback({ label, accent = "#00E5FF" }: { label: string; accent?: string }) {
  return (
    <div
      // Libellé un peu au-dessus du centre : le bouton « Essayer » occupe le centre.
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-deep-navy pb-[30%]"
      style={{ backgroundImage: `radial-gradient(circle at 50% 38%, ${accent}33, transparent 62%)` }}
    >
      <div aria-hidden className="grid-bg-fine absolute inset-0 opacity-70" />
      <span className="relative px-4 text-center font-display text-sm font-semibold tracking-[0.14em] text-arctic-white/90">
        {label}
      </span>
    </div>
  );
}
