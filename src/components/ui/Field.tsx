import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const inputBase =
  "w-full rounded-md border border-titanium bg-midnight/60 px-4 py-3 text-arctic-white placeholder:text-graphite outline-none transition-colors focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/40";

export function FieldWrap({
  label,
  htmlFor,
  error,
  required,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-arctic-white">
        {label} {required && <span className="text-neon-cyan">*</span>}
      </label>
      {children}
      {error && <span className="text-sm text-mission-amber">{error}</span>}
    </div>
  );
}

export { inputBase };
