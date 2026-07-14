import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { toolGroups } from "@/content/tools";

export function ToolsGrid() {
  return (
    <section className="relative bg-deep-navy py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Outils"
          title={<>Les bons outils, au service du <span className="text-gradient-blue">résultat</span>.</>}
          intro="Nous sélectionnons les outils selon les besoins du projet. La technologie accélère la production, mais chaque résultat reste contrôlé, personnalisé et adapté à la marque."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {toolGroups.map((g) => (
            <Reveal key={g.category} className="rounded-lg glass p-6">
              <h3 className="kicker !text-neon-cyan">{g.category}</h3>
              <ul className="mt-4 space-y-2.5">
                {g.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-sm text-mist">
                    <span className="h-1 w-1 rounded-full bg-electric-blue" />
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
