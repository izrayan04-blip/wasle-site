import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/content/services";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion/Reveal";
import { TechFrame } from "@/components/graphics/TechFrame";

export function ServiceDetail({
  service,
  alt = false,
  visual,
}: {
  service: Service;
  alt?: boolean;
  visual?: ReactNode;
}) {
  return (
    <section id={service.id} className={`relative scroll-mt-24 py-24 ${alt ? "bg-deep-navy" : "bg-midnight"}`}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          {/* Left : intro + visual */}
          <Reveal className={alt ? "lg:order-2" : ""}>
            <p className="kicker !text-neon-cyan">{service.eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-arctic-white sm:text-[2.4rem]">
              {service.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-mist">{service.intro}</p>

            <div className="mt-8">
              {visual ?? (
                <TechFrame>
                  <div className="relative aspect-[16/10] w-full">
                    <Image src={service.image} alt={service.title} fill className="object-cover" />
                  </div>
                </TechFrame>
              )}
            </div>

            <blockquote className="mt-8 rounded-lg border-l-2 border-neon-cyan bg-white/[0.02] p-5 text-arctic-white">
              {service.promise}
            </blockquote>
          </Reveal>

          {/* Right : offerings, platforms, process */}
          <Reveal className={alt ? "lg:order-1" : ""}>
            <div className="rounded-lg glass p-7">
              <h3 className="kicker !text-graphite">{service.deliverablesLabel}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.offerings.map((o) => (
                  <Tag key={o}>{o}</Tag>
                ))}
              </div>

              {service.platforms && (
                <>
                  <h3 className="kicker !text-graphite mt-8">Plateformes</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.platforms.map((p) => (
                      <Tag key={p}>{p}</Tag>
                    ))}
                  </div>
                </>
              )}

              <h3 className="kicker !text-graphite mt-8">Processus</h3>
              <ol className="mt-4 space-y-3">
                {service.process.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-mist">
                    <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-md border border-titanium font-display text-[0.65rem] text-neon-cyan">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <Button href={service.cta.href} size="md">
                  {service.cta.label} <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
