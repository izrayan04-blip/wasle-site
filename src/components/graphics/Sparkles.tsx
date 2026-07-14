"use client";

import { useMemo } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Particules pétillantes (twinkle) — transform/opacity uniquement, coupées si reduced-motion.
 */
export function Sparkles({ count = 26, className = "" }: { count?: number; className?: string }) {
  const reduce = useReducedMotion();

  const dots = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2.4 + 1,
        delay: Math.random() * 4,
        dur: Math.random() * 2.5 + 2,
        cyan: Math.random() > 0.45,
      })),
    [count]
  );

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {dots.map((d, i) => (
        <span
          key={i}
          className={reduce ? "" : "animate-twinkle"}
          style={{
            position: "absolute",
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            borderRadius: "9999px",
            background: d.cyan ? "#00E5FF" : "#F5F7FA",
            boxShadow: `0 0 ${d.size * 3}px ${d.cyan ? "#00E5FF" : "#bcd9ff"}`,
            opacity: reduce ? 0.45 : 0,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.dur}s`,
          }}
        />
      ))}
    </div>
  );
}
