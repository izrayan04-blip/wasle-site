export function GlowOrbit({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <svg viewBox="0 0 200 200" className="h-full w-full opacity-60">
        <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(0,182,255,0.18)" strokeWidth="0.6" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(0,229,255,0.22)" strokeWidth="0.6" strokeDasharray="3 6" />
        <circle cx="100" cy="100" r="44" fill="none" stroke="rgba(0,182,255,0.28)" strokeWidth="0.6" />
        <circle cx="100" cy="4" r="2.4" fill="#00E5FF" />
        <circle cx="196" cy="100" r="1.8" fill="#00B6FF" />
        <line x1="100" y1="100" x2="100" y2="4" stroke="rgba(0,229,255,0.3)" strokeWidth="0.5" />
      </svg>
    </div>
  );
}
