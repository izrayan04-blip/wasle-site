import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";

export const metadata = pageMeta({
  title: "Politique de confidentialité",
  description: "Politique de confidentialité de WASLE : données collectées, finalités, durée de conservation, sous-traitants et droits RGPD.",
  path: "/politique-confidentialite",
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

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Vie privée" title="Politique de confidentialité" intro="Cette page explique comment WASLE collecte et traite vos données personnelles." />
      <Container className="pb-24">
        <div className="mx-auto max-w-3xl">
          <Block title="Responsable du traitement">
            <p>{site.name} — {TODO} (raison sociale). Contact : {site.email}.</p>
          </Block>
          <Block title="Données collectées">
            <p>Via nos formulaires de contact et de candidature : nom, e-mail, téléphone (facultatif), entreprise/projet, service recherché, budget, délai, description, liens de références, fichiers éventuels.</p>
          </Block>
          <Block title="Finalités">
            <p>Répondre à vos demandes, établir des devis, traiter les candidatures et assurer le suivi de la relation. Aucune donnée n&apos;est vendue.</p>
          </Block>
          <Block title="Base légale">
            <p>Votre consentement (recueilli via la case dédiée) et l&apos;intérêt légitime de WASLE à traiter les demandes reçues.</p>
          </Block>
          <Block title="Durée de conservation">
            <p>Les données sont conservées {TODO} (durée à définir, ex. 3 ans après le dernier contact), puis supprimées ou anonymisées.</p>
          </Block>
          <Block title="Sous-traitants & destinataires">
            <p>Les formulaires peuvent être traités via Formspree (transmission des messages) et le site est hébergé par Vercel. Ces prestataires n&apos;utilisent pas vos données à d&apos;autres fins.</p>
          </Block>
          <Block title="Cookies">
            <p>Le site n&apos;installe des cookies de mesure d&apos;audience qu&apos;après votre consentement via le bandeau dédié. Vous pouvez les refuser sans impact sur la navigation.</p>
          </Block>
          <Block title="Vos droits">
            <p>Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, d&apos;opposition et de portabilité. Pour les exercer, écrivez à {site.email}. Vous pouvez aussi saisir l&apos;autorité de contrôle compétente ({TODO}, ex. la CNIL).</p>
          </Block>
        </div>
      </Container>
    </>
  );
}
