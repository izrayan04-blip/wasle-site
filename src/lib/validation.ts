import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Indiquez votre nom et prénom."),
  company: z.string().optional(),
  email: z.string().email("Adresse e-mail invalide."),
  phone: z.string().optional(),
  service: z.enum(["contenu", "site", "landing", "solution", "plusieurs"], {
    errorMap: () => ({ message: "Sélectionnez un service." }),
  }),
  budget: z.string().optional(),
  deadline: z.string().optional(),
  message: z.string().min(10, "Décrivez votre projet en quelques mots."),
  references: z.string().optional(),
  // honeypot anti-spam
  website: z.string().max(0).optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Votre consentement est nécessaire." }),
  }),
});
export type ContactValues = z.infer<typeof contactSchema>;

export const applicationSchema = z.object({
  name: z.string().min(2, "Indiquez votre nom et prénom."),
  email: z.string().email("Adresse e-mail invalide."),
  profile: z.enum(["content", "web", "polyvalent"], {
    errorMap: () => ({ message: "Sélectionnez un profil." }),
  }),
  portfolio: z.string().optional(),
  message: z.string().min(10, "Présentez-vous en quelques mots."),
  website: z.string().max(0).optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Votre consentement est nécessaire." }),
  }),
});
export type ApplicationValues = z.infer<typeof applicationSchema>;

export const recruitmentSchema = z.object({
  name: z.string().min(2, "Indiquez votre nom et prénom."),
  email: z.string().email("Adresse e-mail invalide."),
  country: z.string().min(2, "Indiquez votre pays."),
  profile: z.enum(["strategist", "creative", "maker", "connector", "hybrid"], {
    errorMap: () => ({ message: "Sélectionnez un profil." }),
  }),
  role: z.string().min(2, "Indiquez votre rôle ou spécialité."),
  portfolio: z.string().min(3, "Ajoutez un portfolio ou un lien professionnel."),
  availability: z.string().min(2, "Indiquez vos disponibilités."),
  experience: z.string().optional(),
  message: z.string().min(10, "Présentez-vous en quelques mots."),
  website: z.string().max(0).optional(), // honeypot
  consent: z.literal(true, {
    errorMap: () => ({ message: "Votre consentement est nécessaire." }),
  }),
});
export type RecruitmentValues = z.infer<typeof recruitmentSchema>;
