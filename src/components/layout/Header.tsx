"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      id="site-header"
      className={cn(
        "fixed inset-x-0 top-0 z-[80] transition-all duration-300",
        scrolled ? "glass-strong border-b border-titanium/70 py-3" : "border-b border-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-container items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-sm font-medium transition-colors",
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
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md border border-titanium p-2 text-arctic-white lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 top-0 z-[70] flex flex-col bg-midnight/97 px-6 pb-10 pt-24 transition-all duration-300 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <nav aria-label="Navigation mobile" className="flex flex-col gap-2">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between border-b border-titanium/50 py-4 font-display text-lg tracking-wide text-arctic-white"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {item.label}
              <ArrowUpRight className="h-5 w-5 text-neon-cyan" />
            </Link>
          ))}
        </nav>
        <div className="mt-8">
          <Button href={primaryCta.href} size="lg" className="w-full">
            {primaryCta.label} <ArrowUpRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
