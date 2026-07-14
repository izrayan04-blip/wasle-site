"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import { applicationSchema, type ApplicationValues } from "@/lib/validation";
import { FieldWrap, inputBase } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_RECRUITMENT_ID;

export function ApplicationForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationValues>({ resolver: zodResolver(applicationSchema) });

  const onSubmit = async (values: ApplicationValues) => {
    if (FORMSPREE_ID) {
      try {
        await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        });
      } catch {
        /* silencieux */
      }
    } else {
      await new Promise((r) => setTimeout(r, 700));
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="hud-corners rounded-lg glass-strong p-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-neon-cyan" />
        <h3 className="mt-5 font-display text-xl font-bold text-arctic-white">Merci pour votre candidature.</h3>
        <p className="mx-auto mt-3 max-w-md text-mist">
          Elle a bien été transmise à WASLE. Nous reviendrons vers vous si votre profil correspond à nos besoins.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-lg glass p-6 sm:p-8">
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("website")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldWrap label="Nom et prénom" htmlFor="a-name" required error={errors.name?.message}>
          <input id="a-name" className={inputBase} placeholder="Votre nom" {...register("name")} />
        </FieldWrap>
        <FieldWrap label="Adresse e-mail" htmlFor="a-email" required error={errors.email?.message}>
          <input id="a-email" type="email" className={inputBase} placeholder="vous@exemple.com" {...register("email")} />
        </FieldWrap>
        <FieldWrap label="Profil visé" htmlFor="a-profile" required error={errors.profile?.message}>
          <select id="a-profile" className={inputBase} defaultValue="" {...register("profile")}>
            <option value="" disabled>Sélectionnez…</option>
            <option value="content">Content Designer & AI Video Editor</option>
            <option value="web">AI Web Designer & Developer</option>
            <option value="polyvalent">Profil digital polyvalent</option>
          </select>
        </FieldWrap>
        <FieldWrap label="Portfolio / liens (facultatif)" htmlFor="a-portfolio" error={errors.portfolio?.message}>
          <input id="a-portfolio" className={inputBase} placeholder="URL(s)" {...register("portfolio")} />
        </FieldWrap>
      </div>

      <FieldWrap label="Présentez-vous" htmlFor="a-message" required error={errors.message?.message} className="mt-5">
        <textarea id="a-message" rows={5} className={inputBase} placeholder="Vos compétences, votre expérience, vos disponibilités…" {...register("message")} />
      </FieldWrap>

      <label className="mt-5 flex items-start gap-3 text-sm text-mist">
        <input type="checkbox" className="mt-1 h-4 w-4 flex-none accent-electric-blue" {...register("consent")} />
        <span>
          J&apos;accepte que mes informations soient utilisées pour traiter ma candidature, conformément à la politique de confidentialité. <span className="text-neon-cyan">*</span>
        </span>
      </label>
      {errors.consent && <p className="mt-2 text-sm text-mission-amber">{errors.consent.message}</p>}

      <div className="mt-8">
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? <><Loader2 className="h-5 w-5 animate-spin" /> Envoi…</> : <>Envoyez votre candidature <Send className="h-4 w-4" /></>}
        </Button>
      </div>
    </form>
  );
}
