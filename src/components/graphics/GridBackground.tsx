export function GridBackground({
  fine = false,
  className = "",
}: {
  fine?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${fine ? "grid-bg-fine" : "grid-bg"} mask-fade-y ${className}`}
    />
  );
}
