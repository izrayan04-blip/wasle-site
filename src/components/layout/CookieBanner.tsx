"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const KEY = "wasle-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      /* ignore */
    }
  }, []);

  const decide = (choice: "accepted" | "declined") => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 z-[85] mx-auto max-w-2xl rounded-lg glass-strong p-5 shadow-card sm:inset-x-auto sm:right-6">
      <button
        type="button"
        aria-label="Fermer"
        onClick={() => decide("declined")}
        className="absolute right-3 top-3 text-graphite hover:text-arctic-white"
      >
        <X className="h-4 w-4" />
      </button>
      <p className="pr-6 text-sm leading-relaxed text-mist">
        Nous utilisons des cookies de mesure d&apos;audience pour améliorer votre expérience. Vous pouvez les accepter ou les refuser. En savoir plus dans notre{" "}
        <Link href="/politique-confidentialite" className="text-neon-cyan underline underline-offset-2">
          politique de confidentialité
        </Link>
        .
      </p>
      <div className="mt-4 flex gap-3">
        <Button size="sm" onClick={() => decide("accepted")}>
          Accepter
        </Button>
        <Button size="sm" variant="secondary" onClick={() => decide("declined")}>
          Refuser
        </Button>
      </div>
    </div>
  );
}
