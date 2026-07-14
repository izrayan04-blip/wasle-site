import { cn } from "@/lib/utils";

const styleByStatus: Record<string, string> = {
  "Projet interne": "border-electric-blue/40 text-electric-blue",
  Concept: "border-neon-cyan/40 text-neon-cyan",
  "Démonstration": "border-mist/30 text-mist",
  "Réalisation client": "border-mission-amber/50 text-mission-amber",
};

export function StatusTag({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border bg-midnight/60 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-wider backdrop-blur",
        styleByStatus[status] ?? "border-titanium text-mist"
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-titanium/80 bg-white/[0.02] px-3 py-1.5 text-sm text-mist transition-colors hover:border-neon-cyan/50 hover:text-arctic-white">
      {children}
    </span>
  );
}
