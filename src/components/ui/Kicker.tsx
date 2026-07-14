export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 kicker">
      <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-glow" />
      {children}
    </span>
  );
}
