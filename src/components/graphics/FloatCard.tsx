"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

const item = {
  hidden: { opacity: 0, y: 24, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
};

/** Carte flottante en verre avec coins HUD, entrée animée + flottement continu. */
export function FloatCard({
  className = "",
  delay = 0,
  children,
  reduce,
}: {
  className?: string;
  delay?: number;
  children: ReactNode;
  reduce: boolean | null;
}) {
  return (
    <motion.div variants={item} className={`absolute ${className}`}>
      <div
        className="hud-corners rounded-lg glass-strong p-3 shadow-card"
        style={reduce ? undefined : { animation: `float 7s ease-in-out ${delay}s infinite` }}
      >
        {children}
      </div>
    </motion.div>
  );
}

export const floatItemVariants = item;
