import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
  interactive = true,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "hud-corners relative overflow-hidden rounded-lg glass p-6 transition-all duration-300",
        interactive &&
          "hover:-translate-y-1 hover:border-neon-cyan/50 hover:shadow-glow",
        className
      )}
    >
      {children}
    </div>
  );
}
