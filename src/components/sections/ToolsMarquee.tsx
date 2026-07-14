"use client";

import { marqueeTools } from "@/content/tools";

export function ToolsMarquee() {
  const items = [...marqueeTools, ...marqueeTools];
  return (
    <section className="relative border-y border-titanium/60 bg-midnight py-10">
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
          {items.map((t, i) => (
            <span key={i} className="inline-flex items-center gap-3 font-display text-lg tracking-wide text-graphite">
              <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan/70" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
