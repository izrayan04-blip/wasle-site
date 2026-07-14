"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "./ContactForm";
import type { ContactValues } from "@/lib/validation";

const map: Record<string, ContactValues["service"]> = {
  contenu: "contenu",
  site: "site",
  landing: "landing",
  plusieurs: "plusieurs",
};

export function ContactFormLoader() {
  const params = useSearchParams();
  const raw = params.get("service") ?? "";
  return <ContactForm defaultService={map[raw]} />;
}
