"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav, primaryCta } from "@/content/site";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Menu mobile ouvert : défilement bloqué, page inerte derrière, Échap pour fermer.
  useEffect(() => {
    if (!open) return;
    const background = [document.getElementById("contenu"), document.getElementById("site-footer")].filter(
      (el): el is HTMLElement => el !== null
    );
    document.body.style.overflow = "hidden";
    background.forEach((el) => el.setAttribute("inert", ""));
    drawerRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      background.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        id="site-header"
        className={cn(
          "fixed inset-x-0 top-0 z-[80] transition-all duration-300",
          scrolled || open ? "glass-strong border-b border-titanium/70 py-3" : "border-b border-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-container items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />

          <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative text-[0.95rem] font-medium transition-colors",
                    active ? "text-arctic-white" : "text-mist hover:text-arctic-white",
                    // Entre 1024 et 1280 px, le logo suffit pour revenir à l'accueil.
                    item.href === "/" && "hidden xl:inline"
                  )}
                >
                  {item.label}
                  {active && <span className="absolute -bottom-1.5 left-0 h-px w-full bg-neon-cyan shadow-glow" />}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button href={primaryCta.href} size="sm">
              {primaryCta.label} <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-titanium bg-midnight/60 text-arctic-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Menu mobile : hors du <header>, dont le flou (backdrop-filter) enfermerait un élément fixe. */}
      {open && (
        <div
          id="menu-mobile"
          ref={drawerRef}
          className="viewer-in fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-midnight px-6 pb-10 pt-24 lg:hidden"
        >
          <div aria-hidden className="grid-bg-fine pointer-events-none absolute inset-0 opacity-40" />
          <nav aria-label="Navigation mobile" className="relative flex flex-col">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between border-b border-titanium/60 py-4 font-display text-xl tracking-wide",
                    active ? "text-neon-cyan" : "text-arctic-white"
                  )}
                >
                  {item.label}
                  <ArrowUpRight aria-hidden className="h-5 w-5 text-neon-cyan" />
                </Link>
              );
            })}
          </nav>
          <div className="relative mt-8">
            <Button href={primaryCta.href} size="lg" className="w-full">
              {primaryCta.label} <ArrowUpRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
