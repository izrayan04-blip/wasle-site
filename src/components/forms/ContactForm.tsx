"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send, Loader2, AlertCircle } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/validation";
import { FieldWrap, inputBase } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { submitForm } from "@/lib/submit";
import { site } from "@/content/site";

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "/api/contact.php";

export function ContactForm({
  defaultService,
  defaultMessage,
}: {
  defaultService?: ContactValues["service"];
  defaultMessage?: string;
}) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mountedAt = useRef(Date.now());
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { service: defaultService, message: defaultMessage },
  });

  const onSubmit = async (values: ContactValues) => {
    setError(null);
    const result = await submitForm(ENDPOINT, values, mountedAt.current);
    if (result.ok) {
      setSent(true);
    } else {
      setError(result.message);
    }
  };

  if (sent) {
    return (
      <div className="hud-corners rounded-lg glass-strong p-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-neon-cyan" />
        <h3 className="mt-5 font-display text-xl font-bold text-arctic-white">Merci pour votre demande.</h3>
        <p className="mx-auto mt-3 max-w-md text-mist">
          Votre projet a bien été transmis à WASLE. Nous reviendrons vers vous dès que possible.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-lg glass p-6 sm:p-8">
      {/* honeypot */}
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("website")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldWrap label="Nom et prénom" htmlFor="name" required error={errors.name?.message}>
          <input id="name" className={inputBase} placeholder="Votre nom" {...register("name")} />
        </FieldWrap>
        <FieldWrap label="Entreprise ou projet" htmlFor="company" error={errors.company?.message}>
          <input id="company" className={inputBase} placeholder="Nom de l'entreprise / du projet" {...register("company")} />
        </FieldWrap>
        <FieldWrap label="Adresse e-mail" htmlFor="email" required error={errors.email?.message}>
          <input id="email" type="email" className={inputBase} placeholder="vous@exemple.com" {...register("email")} />
        </FieldWrap>
        <FieldWrap label="Téléphone (facultatif)" htmlFor="phone" error={errors.phone?.message}>
          <input id="phone" type="tel" className={inputBase} placeholder="+..." {...register("phone")} />
        </FieldWrap>
        <FieldWrap label="Service recherché" htmlFor="service" required error={errors.service?.message}>
          <select id="service" className={inputBase} defaultValue="" {...register("service")}>
            <option value="" disabled>Sélectionnez…</option>
            <option value="contenu">Création de contenu</option>
            <option value="site">Site vitrine</option>
            <option value="landing">Landing page</option>
            <option value="solution">Une démo ou un projet du Store</option>
            <option value="plusieurs">Plusieurs services</option>
          </select>
        </FieldWrap>
        <FieldWrap label="Budget indicatif (facultatif)" htmlFor="budget" error={errors.budget?.message}>
          <input id="budget" className={inputBase} placeholder="Ex : à définir" {...register("budget")} />
        </FieldWrap>
        <FieldWrap label="Délai souhaité (facultatif)" htmlFor="deadline" error={errors.deadline?.message}>
          <input id="deadline" className={inputBase} placeholder="Ex : sous 1 mois" {...register("deadline")} />
        </FieldWrap>
        <FieldWrap label="Liens de références (facultatif)" htmlFor="references" error={errors.references?.message}>
          <input id="references" className={inputBase} placeholder="URL(s)" {...register("references")} />
        </FieldWrap>
      </div>

      <FieldWrap label="Description du projet" htmlFor="message" required error={errors.message?.message} className="mt-5">
        <textarea id="message" rows={5} className={inputBase} placeholder="Présentez votre activité, votre idée et vos besoins…" {...register("message")} />
      </FieldWrap>

      <label className="mt-5 flex items-start gap-3 text-sm text-mist">
        <input type="checkbox" className="mt-1 h-4 w-4 flex-none accent-electric-blue" {...register("consent")} />
        <span>
          J&apos;accepte que mes informations soient utilisées pour être recontacté(e), conformément à la politique de confidentialité. <span className="text-neon-cyan">*</span>
        </span>
      </label>
      {errors.consent && <p className="mt-2 text-sm text-mission-amber">{errors.consent.message}</p>}

      {error && (
        <p className="mt-4 flex items-start gap-2 text-sm text-mission-amber">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-none" />
          <span>
            {error}{" "}
            <a href={`mailto:${site.email}`} className="underline underline-offset-2">
              {site.email}
            </a>
          </span>
        </p>
      )}

      <div className="mt-8">
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? <><Loader2 className="h-5 w-5 animate-spin" /> Envoi…</> : <>Parlons de votre projet <Send className="h-4 w-4" /></>}
        </Button>
      </div>
    </form>
  );
}
