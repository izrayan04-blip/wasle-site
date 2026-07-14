export function AuroraBackground({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -top-1/3 left-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,182,255,0.16),transparent_60%)] blur-2xl animate-gradient-drift" />
      <div className="absolute top-1/4 -left-1/4 h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.12),transparent_60%)] blur-2xl animate-gradient-drift-2" />
      <div className="absolute -bottom-1/3 right-0 h-[50vmax] w-[50vmax] rounded-full bg-[radial-gradient(circle,rgba(15,22,36,0.9),transparent_65%)] blur-2xl" />
    </div>
  );
}
