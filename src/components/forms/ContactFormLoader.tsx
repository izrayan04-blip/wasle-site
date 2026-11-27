"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "./ContactForm";
import type { ContactValues } from "@/lib/validation";
import { showroom } from "@/content/showroom";
import { storeItems } from "@/content/store";

const map: Record<string, ContactValues["service"]> = {
  contenu: "contenu",
  site: "site",
  landing: "landing",
  solution: "solution",
  plusieurs: "plusieurs",
};

/** Projets qu'un lien peut pré-sélectionner (?projet=<slug>) : uniquement des noms connus. */
const projects = new Map<string, string>([
  ...showroom.map((item) => [item.slug, item.name] as const),
  ...storeItems.map((item) => [item.slug, `${item.name} (Wasle Store)`] as const),
]);

export function ContactFormLoader() {
  const params = useSearchParams();
  const projectName = projects.get(params.get("projet") ?? "");
  const service = map[params.get("service") ?? ""] ?? (projectName ? "solution" : undefined);
  const message = projectName ? `Bonjour, je souhaite en savoir plus sur : ${projectName}.\n\n` : undefined;
  return <ContactForm defaultService={service} defaultMessage={message} />;
}
