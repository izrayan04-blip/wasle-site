import type { ReactNode } from "react";
import { Kicker } from "./Kicker";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto max-w-3xl text-center", "max-w-3xl", className)}>
      {eyebrow && <Kicker>{eyebrow}</Kicker>}
      <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-arctic-white sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {intro && <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">{intro}</p>}
    </Reveal>
  );
}
