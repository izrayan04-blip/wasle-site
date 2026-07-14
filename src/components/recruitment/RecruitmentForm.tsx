"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send, Loader2, AlertCircle } from "lucide-react";
import { recruitmentSchema, type RecruitmentValues } from "@/lib/validation";
import { FieldWrap, inputBase } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_RECRUITMENT_ID;

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

const PROFILE_LABELS: Record<string, string> = {
  strategist: "Stratège", creative: "Créatif", maker: "Maker", connector: "Connecteur", hybrid: "Profil hybride",
};

export function RecruitmentForm() {
  const [status, setStatus] = useState<Status>("idle");
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<RecruitmentValues>({
    resolver: zodResolver(recruitmentSchema),
  });

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("profil");
    if (fromUrl && PROFILE_LABELS[fromUrl]) setValue("profile", fromUrl as RecruitmentValues["profile"]);
    const onPick = (e: Event) => {
      const id = (e as CustomEvent).detail as string;
      if (PROFILE_LABELS[id]) setValue("profile", id as RecruitmentValues["profile"]);
    };
    window.addEventListener("wasle:profile", onPick);
    return () => window.removeEventListener("wasle:profile", onPick);
  }, [setValue]);

  const onSubmit = async (values: RecruitmentValues) => {
    if (!FORMSPREE_ID) { setStatus("unconfigured"); return; }
    setStatus("submitting");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="hud-corners rounded-lg glass-strong p-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-neon-cyan" />
        <h3 className="mt-5 font-display text-xl font-bold text-arctic-white">Merci.</h3>
        <p className="mx-auto mt-3 max-w-md text-mist">
          Votre candidature a bien été transmise à WASLE. Nous reviendrons vers vous si votre profil correspond à un besoin actuel ou futur.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-lg glass p-6 sm:p-8">
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("website")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldWrap label="Nom et prénom" htmlFor="r-name" required error={errors.name?.message}>
          <input id="r-name" className={inputBase} placeholder="Votre nom" {...register("name")} />
        </FieldWrap>
        <FieldWrap label="Adresse e-mail" htmlFor="r-email" required error={errors.email?.message}>
          <input id="r-email" type="email" className={inputBase} placeholder="vous@exemple.com" {...register("email")} />
        </FieldWrap>
        <FieldWrap label="Pays" htmlFor="r-country" required error={errors.country?.message}>
          <input id="r-country" className={inputBase} placeholder="Pays de résidence" {...register("country")} />
        </FieldWrap>
        <FieldWrap label="Profil principal" htmlFor="r-profile" required error={errors.profile?.message}>
          <select id="r-profile" className={inputBase} defaultValue="" {...register("profile")}>
            <option value="" disabled>Sélectionnez…</option>
            <option value="strategist">Stratège</option>
            <option value="creative">Créatif</option>
            <option value="maker">Maker</option>
            <option value="connector">Connecteur</option>
            <option value="hybrid">Profil hybride</option>
          </select>
        </FieldWrap>
        <FieldWrap label="Rôle ou spécialité" htmlFor="r-role" required error={errors.role?.message}>
          <input id="r-role" className={inputBase} placeholder="Ex : Web designer" {...register("role")} />
        </FieldWrap>
        <FieldWrap label="Portfolio ou lien professionnel" htmlFor="r-portfolio" required error={errors.portfolio?.message}>
          <input id="r-portfolio" className={inputBase} placeholder="https://…" {...register("portfolio")} />
        </FieldWrap>
        <FieldWrap label="Disponibilités" htmlFor="r-avail" required error={errors.availability?.message}>
          <input id="r-avail" className={inputBase} placeholder="Ex : missions ponctuelles, temps partiel" {...register("availability")} />
        </FieldWrap>
        <FieldWrap label="Niveau d'expérience (facultatif)" htmlFor="r-exp" error={errors.experience?.message}>
          <input id="r-exp" className={inputBase} placeholder="Facultatif" {...register("experience")} />
        </FieldWrap>
      </div>

      <FieldWrap label="Message" htmlFor="r-message" required error={errors.message?.message} className="mt-5">
        <textarea id="r-message" rows={5} className={inputBase} placeholder="Votre manière de travailler, vos outils, les projets que vous aimez…" {...register("message")} />
      </FieldWrap>

      <label className="mt-5 flex items-start gap-3 text-sm text-mist">
        <input type="checkbox" className="mt-1 h-4 w-4 flex-none accent-electric-blue" {...register("consent")} />
        <span>J&apos;accepte que mes informations soient utilisées pour traiter ma candidature, conformément à la politique de confidentialité. <span className="text-neon-cyan">*</span></span>
      </label>
      {errors.consent && <p className="mt-2 text-sm text-mission-amber">{errors.consent.message}</p>}

      {status === "error" && (
        <p className="mt-4 flex items-center gap-2 text-sm text-mission-amber"><AlertCircle className="h-4 w-4" /> La candidature n&apos;a pas pu être envoyée. Vérifiez les informations ou réessayez dans quelques instants.</p>
      )}
      {status === "unconfigured" && (
        <p className="mt-4 flex items-center gap-2 text-sm text-mission-amber"><AlertCircle className="h-4 w-4" /> Envoi non configuré : ajoutez <code>NEXT_PUBLIC_FORMSPREE_RECRUITMENT_ID</code> dans <code>.env.local</code> pour activer la réception des candidatures.</p>
      )}

      <div className="mt-8">
        <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
          {status === "submitting" ? <><Loader2 className="h-5 w-5 animate-spin" /> Envoi…</> : <>Envoyer ma candidature <Send className="h-4 w-4" /></>}
        </Button>
      </div>
    </form>
  );
}
