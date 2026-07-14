import { Compass, ShieldCheck, Users, Sparkles, Target, CheckCircle2 } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/motion/Reveal";
import { GridBackground } from "@/components/graphics/GridBackground";
import { NodeNetwork } from "@/components/graphics/NodeNetwork";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ProfileSelector } from "@/components/recruitment/ProfileSelector";
import { RecruitmentForm } from "@/components/recruitment/RecruitmentForm";
import { HybridApplyButton } from "@/components/recruitment/HybridApplyButton";

export const metadata = pageMeta({
  title: "Recrutement — Rejoindre le réseau WASLE",
  description:
    "Découvrez les profils Stratège, Créatif, Maker et Connecteur, puis présentez vos compétences pour rejoindre le réseau de talents digitaux de WASLE.",
  path: "/recrutement",
});

const values = [
  { icon: Compass, title: "Autonomie", text: "Savoir avancer, poser les bonnes questions et signaler rapidement un blocage." },
  { icon: CheckCircle2, title: "Rigueur", text: "Livrer un travail propre, vérifié, organisé et réellement exploitable." },
  { icon: Users, title: "Collaboration", text: "Partager les informations utiles, accueillir les retours et contribuer à une dynamique collective." },
  { icon: Sparkles, title: "Curiosité", text: "Apprendre, tester et rester en mouvement dans un environnement digital en évolution." },
  { icon: ShieldCheck, title: "Responsabilité", text: "Respecter les engagements, les délais, les données et la confidentialité des projets." },
  { icon: Target, title: "Sens de l'impact", text: "Comprendre pourquoi le travail est réalisé, pour qui et avec quel objectif." },
];

const remote = [
  "Collaboration 100 % à distance", "Missions adaptées aux compétences", "Briefs et responsabilités clarifiés",
  "Outils partagés et retours centralisés", "Culture de qualité", "Respect des disponibilités et fuseaux horaires",
  "Fonctionnement évolutif selon les projets", "Sans structure inutilement lourde",
];

const steps = [
  { n: "01", title: "Choisissez votre profil", text: "Sélectionnez la famille de compétences qui vous correspond le mieux." },
  { n: "02", title: "Présentez votre travail", text: "Partagez votre portfolio, vos références, vos outils et votre manière de travailler." },
  { n: "03", title: "Premier échange", text: "Si votre profil correspond à un besoin actuel ou futur, WASLE peut vous contacter." },
  { n: "04", title: "Mise en situation éventuelle", text: "Selon le rôle, une courte mise en situation ciblée peut être proposée." },
  { n: "05", title: "Définition de la collaboration", text: "Périmètre, délais, livrables et conditions sont clarifiés avant toute mission." },
];

export default function RecruitmentPage() {
  return (
    <>
      {/* UNIVERS (première section) */}
      <section className="relative overflow-hidden pb-24 pt-32 sm:pt-40">
        <div className="pointer-events-none absolute inset-0"><NodeNetwork /></div>
        <GridBackground />
        <Container className="relative">
          <Kicker>Recrutement</Kicker>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-arctic-white sm:text-5xl lg:text-6xl">
            Vous êtes <span className="text-gradient-blue">plutôt… ?</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            WASLE construit un réseau de talents digitaux, créatifs et techniques capables de collaborer à distance. Sélectionnez le profil qui vous correspond le mieux : chaque univers rassemble plusieurs rôles, compétences et manières de contribuer aux projets.
          </p>
          <div className="mt-12">
            <ProfileSelector />
          </div>
        </Container>
      </section>

      {/* HYBRIDE */}
      <section className="relative py-8">
        <Container>
          <Reveal className="hud-corners overflow-hidden rounded-lg glass p-8 sm:p-12" >
            <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_0.8fr]">
              <div>
                <h2 className="font-display text-2xl font-bold text-arctic-white sm:text-3xl">
                  Vous êtes <span className="text-gradient-blue">plusieurs à la fois</span> ?
                </h2>
                <p className="mt-4 max-w-xl text-mist">
                  Les meilleurs profils ne rentrent pas toujours dans une seule case. Si vous combinez stratégie, création, technique ou relationnel, présentez-nous votre manière de travailler et les compétences que vous souhaitez mettre au service des projets.
                </p>
                <div className="mt-7"><HybridApplyButton /></div>
              </div>
              <div className="relative hidden h-32 items-center justify-center lg:flex">
                <span className="absolute h-4 w-4 rounded-full bg-neon-cyan shadow-glow" />
                {[0, 90, 180, 270].map((deg, i) => (
                  <span key={i} className="absolute h-px w-28" style={{ background: "linear-gradient(90deg,#00E5FF,transparent)", transform: `rotate(${deg + 45}deg)`, transformOrigin: "left center" }} />
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* VALEURS */}
      <section className="relative bg-deep-navy py-24">
        <GridBackground fine />
        <Container className="relative">
          <Kicker>État d&apos;esprit</Kicker>
          <h2 className="mt-4 font-display text-3xl font-bold text-arctic-white sm:text-4xl">
            Au-delà des outils, nous recherchons une <span className="text-gradient-blue">manière de travailler</span>.
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.06} className="hud-corners rounded-lg glass p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-titanium bg-midnight/60 text-neon-cyan"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-5 font-display text-base font-semibold tracking-wide text-arctic-white">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{v.text}</p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* TRAVAILLER AVEC WASLE */}
      <section className="relative py-24">
        <Container>
          <Kicker>Travailler avec WASLE</Kicker>
          <h2 className="mt-4 font-display text-3xl font-bold text-arctic-white sm:text-4xl">
            Un studio distribué, une <span className="text-gradient-blue">méthode commune</span>.
          </h2>
          <p className="mt-5 max-w-3xl text-lg text-mist">
            WASLE travaille à distance avec des profils complémentaires mobilisés selon les besoins de chaque projet. L&apos;objectif est de créer une collaboration claire, responsable et efficace, sans structure inutilement lourde.
          </p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {remote.map((r) => (
              <div key={r} className="rounded-lg glass p-5 text-sm text-mist">{r}</div>
            ))}
          </div>
        </Container>
      </section>

      {/* PARCOURS */}
      <section className="relative bg-deep-navy py-24">
        <GridBackground fine />
        <Container className="relative">
          <Kicker>Candidature</Kicker>
          <h2 className="mt-4 font-display text-3xl font-bold text-arctic-white sm:text-4xl">
            Comment se déroule la <span className="text-gradient-blue">candidature</span> ?
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06} className="rounded-lg glass p-6">
                <span className="font-display text-xl text-neon-cyan">{s.n}</span>
                <h3 className="mt-3 font-display text-sm font-semibold text-arctic-white">{s.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-mist">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* FORMULAIRE */}
      <section id="candidature" className="relative scroll-mt-24 py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Kicker>Réseau WASLE</Kicker>
            <h2 className="mt-4 font-display text-3xl font-bold text-arctic-white sm:text-4xl">
              Rejoignez le <span className="text-gradient-blue">réseau WASLE</span>.
            </h2>
            <p className="mt-4 text-mist">Présentez-nous votre profil, vos compétences et les projets sur lesquels vous aimez travailler.</p>
            <div className="mt-10"><RecruitmentForm /></div>
          </div>
        </Container>
      </section>

      <FinalCTA
        title="Votre talent peut trouver sa place dans le système."
        text="Que vous soyez stratège, créatif, maker, connecteur ou un mélange des quatre, nous voulons comprendre ce que vous savez construire et la manière dont vous aimez collaborer."
      />
    </>
  );
}
