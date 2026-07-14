import type { ReactNode } from "react";

/** Cadre modulaire HUD autour d'un visuel. */
export function TechFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-lg glass p-2 ${className}`}>
      <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l border-t border-neon-cyan/60" />
      <span className="pointer-events-none absolute right-2 top-2 h-4 w-4 border-r border-t border-neon-cyan/60" />
      <span className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 border-b border-l border-neon-cyan/60" />
      <span className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b border-r border-neon-cyan/60" />
      <div className="overflow-hidden rounded-md">{children}</div>
    </div>
  );
}
