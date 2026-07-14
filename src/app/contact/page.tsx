import { Suspense } from "react";
import { Mail, Globe2, Clock } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { ContactFormLoader } from "@/components/forms/ContactFormLoader";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/content/site";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Parlons de votre projet. Présentez votre activité, votre idée et vos besoins : WASLE revient vers vous avec une proposition adaptée, sur devis.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Parlons de votre <span className="text-gradient-blue">projet</span>.</>}
        intro="Présentez-nous votre activité, votre idée et vos besoins. Nous reviendrons vers vous afin de définir la solution la plus adaptée."
      />

      <section className="relative pb-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
            <Suspense fallback={<ContactForm />}>
              <ContactFormLoader />
            </Suspense>

            <aside className="space-y-4">
              <div className="hud-corners rounded-lg glass p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-titanium bg-midnight/60 text-neon-cyan">
                  <Mail className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-arctic-white">E-mail</h3>
                <a href={`mailto:${site.email}`} className="mt-1 block text-sm text-mist hover:text-arctic-white">{site.email}</a>
              </div>
              <div className="hud-corners rounded-lg glass p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-titanium bg-midnight/60 text-neon-cyan">
                  <Globe2 className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-arctic-white">Organisation</h3>
                <p className="mt-1 text-sm text-mist">Studio 100 % à distance, disponible pour des projets partout.</p>
              </div>
              <div className="hud-corners rounded-lg glass p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-titanium bg-midnight/60 text-neon-cyan">
                  <Clock className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-arctic-white">Réponse</h3>
                <p className="mt-1 text-sm text-mist">Nous revenons vers vous dès que possible après analyse de votre demande.</p>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
