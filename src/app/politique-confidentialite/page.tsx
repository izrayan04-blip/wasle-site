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
            <p>{site.name} — {TODO} (nom de l&apos;éditeur du site). Contact : {site.email}.</p>
          </Block>
          <Block title="Données collectées">
            <p>Via nos formulaires de contact et de candidature : nom, e-mail, téléphone (facultatif), entreprise/projet, service recherché, budget, délai, description, liens de références. Pour les candidatures : pays, profil, rôle, portfolio, disponibilités et expérience.</p>
            <p>À des fins de sécurité et de lutte contre le spam, votre adresse IP est enregistrée au moment de l&apos;envoi du formulaire.</p>
          </Block>
          <Block title="Finalités">
            <p>Répondre à vos demandes, établir des devis, traiter les candidatures et assurer le suivi de la relation. Aucune donnée n&apos;est vendue.</p>
          </Block>
          <Block title="Base légale">
            <p>Votre consentement (recueilli via la case dédiée) et l&apos;intérêt légitime de WASLE à traiter les demandes reçues.</p>
          </Block>
          <Block title="Durée de conservation">
            <p>Les demandes de contact sont conservées 3 ans à compter du dernier échange. Les candidatures sont conservées 2 ans à compter de leur réception. Au-delà, les données sont supprimées.</p>
          </Block>
          <Block title="Sous-traitants & destinataires">
            <p>Les messages envoyés via les formulaires sont traités directement sur notre hébergement et transmis par e-mail à l&apos;équipe {site.name}. Aucun service tiers de collecte de formulaires n&apos;est utilisé.</p>
            <p>Le site et la messagerie sont hébergés par LWS — Ligne Web Services (10 rue de Penthièvre, 75008 Paris, France). Les données restent hébergées dans l&apos;Union européenne et ne font l&apos;objet d&apos;aucun transfert hors UE.</p>
            <p>Les polices de caractères sont servies depuis notre propre serveur : aucune requête n&apos;est adressée à un service tiers lors de votre navigation.</p>
          </Block>
          <Block title="Cookies">
            <p>Le site n&apos;utilise aucun cookie de mesure d&apos;audience ni de traceur publicitaire. Seul votre choix concernant le bandeau d&apos;information est mémorisé localement dans votre navigateur (stockage local), afin de ne pas vous le réafficher. Cette information ne quitte jamais votre appareil.</p>
          </Block>
          <Block title="Vos droits">
            <p>Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, d&apos;opposition, de limitation et de portabilité de vos données. Pour les exercer, écrivez à {site.email}.</p>
            <p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la CNIL (Commission Nationale de l&apos;Informatique et des Libertés), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07 — <a href="https://www.cnil.fr" className="text-neon-cyan underline underline-offset-2" rel="noopener noreferrer" target="_blank">cnil.fr</a>.</p>
          </Block>
        </div>
      </Container>
    </>
  );
}
