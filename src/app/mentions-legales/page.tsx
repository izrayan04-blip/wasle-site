import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";

export const metadata = pageMeta({
  title: "Mentions légales",
  description: "Mentions légales du site WASLE : éditeur, responsable de publication, hébergeur et propriété intellectuelle.",
  path: "/mentions-legales",
});

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-titanium/50 py-8">
      <h2 className="font-display text-lg font-bold text-arctic-white">{title}</h2>
      <div className="mt-3 space-y-2 text-mist">{children}</div>
    </section>
  );
}

const TODO = <span className="rounded bg-mission-amber/15 px-1.5 py-0.5 text-mission-amber">[À COMPLÉTER]</span>;

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero eyebrow="Informations légales" title="Mentions légales" />
      <Container className="pb-24">
        <div className="mx-auto max-w-3xl">
          <Block title="Éditeur du site">
            <p>Le site {site.name} ({site.descriptor}) est édité par {TODO} (nom et prénom de l&apos;éditeur).</p>
            <p>Adresse : {TODO} (adresse postale de l&apos;éditeur).</p>
            <p>E-mail de contact : {site.email}</p>
            <p className="text-sm">
              Le projet {site.name} n&apos;est pas encore constitué en société. Ces mentions seront complétées
              (raison sociale, forme juridique, SIRET, capital social, numéro de TVA) dès l&apos;immatriculation.
            </p>
          </Block>
          <Block title="Responsable de la publication">
            <p>{TODO} (nom du responsable de la publication).</p>
          </Block>
          <Block title="Hébergement">
            <p>
              Le site est hébergé par LWS — Ligne Web Services, 10 rue de Penthièvre, 75008 Paris, France.
              Téléphone : 01 77 62 30 03 — <a href="https://www.lws.fr" className="text-neon-cyan underline underline-offset-2" rel="noopener noreferrer" target="_blank">lws.fr</a>.
            </p>
          </Block>
          <Block title="Propriété intellectuelle">
            <p>
              L&apos;ensemble des éléments du site (identité visuelle, textes, visuels, logo, code) est la propriété de {site.name}, sauf mention contraire. Toute reproduction ou utilisation sans autorisation est interdite.
            </p>
          </Block>
          <Block title="Données personnelles & cookies">
            <p>
              Le traitement des données collectées via les formulaires et l&apos;usage des cookies sont détaillés dans notre{" "}
              <a href="/politique-confidentialite" className="text-neon-cyan underline underline-offset-2">politique de confidentialité</a>.
            </p>
          </Block>
        </div>
      </Container>
    </>
  );
}
