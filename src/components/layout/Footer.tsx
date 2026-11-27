import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { site, nav, legalNav, socials, primaryCta } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="site-footer" className="relative overflow-hidden border-t border-titanium/70 bg-deep-navy">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent" />
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:pr-8">
            <Logo />
            <p className="mt-2 kicker !text-graphite">{site.descriptor}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">{site.pitch}</p>
            <p className="mt-4 font-display text-sm tracking-wide text-neon-cyan">{site.slogan}</p>
          </div>

          <nav aria-label="Navigation pied de page">
            <h3 className="kicker !text-graphite">Navigation</h3>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-mist transition-colors hover:text-arctic-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="kicker !text-graphite">Services</h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className="text-sm text-mist transition-colors hover:text-arctic-white">
                    {s.id === "creation-de-contenu" ? "Création de contenu" : "Sites vitrines & landing pages"}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="kicker !text-graphite">Contact</h3>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-arctic-white"
            >
              <Mail className="h-4 w-4 text-neon-cyan" />
              {site.email}
            </a>
            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="rounded-md border border-titanium/80 px-3 py-1.5 text-xs text-mist transition-colors hover:border-neon-cyan/50 hover:text-arctic-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <Link
              href={primaryCta.href}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-blue transition-colors hover:text-neon-cyan"
            >
              {primaryCta.label} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-titanium/50 pt-8 text-xs text-graphite sm:flex-row">
          <p>© {year} {site.name}. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalNav.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-mist">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
