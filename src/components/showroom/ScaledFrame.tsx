"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const DEVICE_SIZES = {
  mobile: { width: 390, height: 844 },
  desktop: { width: 1280, height: 800 },
} as const;

/**
 * Iframe rendue à sa taille réelle (390×844 ou 1280×800) puis réduite pour
 * remplir son conteneur : la démo garde sa mise en page d'origine.
 */
export function ScaledIframe({
  src,
  title,
  view,
  onLoad,
  className,
}: {
  src: string;
  title: string;
  view: keyof typeof DEVICE_SIZES;
  onLoad?: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const size = DEVICE_SIZES[view];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / size.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [size.width]);

  return (
    <div ref={ref} className={cn("absolute inset-0 overflow-hidden", className)}>
      {scale > 0 && (
        <iframe
          src={src}
          title={title}
          onLoad={onLoad}
          width={size.width}
          height={size.height}
          className="origin-top-left border-0 bg-white"
          style={{ transform: `scale(${scale})`, width: size.width, height: size.height }}
          {...IFRAME_PROPS}
        />
      )}
    </div>
  );
}

/** Attributs communs : la démo ne peut ni naviguer la page WASLE ni accéder à son contenu. */
export const IFRAME_PROPS = {
  sandbox:
    "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals",
  allow: "clipboard-write",
  referrerPolicy: "strict-origin-when-cross-origin" as const,
  loading: "eager" as const,
};
