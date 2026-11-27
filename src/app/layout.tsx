import type { Metadata, Viewport } from "next";
import { Orbitron, Raleway } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { SkipToContent } from "@/components/layout/SkipToContent";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-orbitron",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.descriptor}`,
    template: `%s · ${site.name}`,
  },
  description: site.pitch,
  applicationName: site.name,
  keywords: [
    "marketing digital", "studio", "création de contenu", "réseaux sociaux",
    "site vitrine", "landing page", "webdesign", "à distance", "WASLE",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.descriptor}`,
    description: site.pitch,
    images: [{ url: "/brand/banner.png", width: 1200, height: 630, alt: site.slogan }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A0E14",
  width: "device-width",
  initialScale: 1,
};

/**
 * Décide, avant le premier affichage, si l'intro d'accueil doit jouer :
 * arrivée sur l'accueil, première fois de la session, mouvement non réduit,
 * pas un robot. Sans JavaScript, l'intro n'apparaît jamais.
 */
const introScript = `try{if(location.pathname==="/"&&!sessionStorage.getItem("wasle-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!/bot|crawl|spider|lighthouse/i.test(navigator.userAgent)){document.documentElement.setAttribute("data-intro","play")}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${orbitron.variable} ${raleway.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="font-sans antialiased">
        <SkipToContent />
        <ScrollProgress />
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
