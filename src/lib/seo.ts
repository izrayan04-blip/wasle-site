import type { Metadata } from "next";
import { site } from "@/content/site";

type PageMetaInput = {
  title: string;
  description: string;
  path?: string;
};

export function pageMeta({ title, description, path = "" }: PageMetaInput): Metadata {
  const url = `${site.url}${path}`;
  const fullTitle = path === "" ? `${site.name} — ${site.descriptor}` : `${title} · ${site.name}`;
  return {
    // `absolute` court-circuite le template "%s · WASLE" du layout racine,
    // qui produirait sinon "Contact · WASLE · WASLE".
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [{ url: "/brand/banner.png", width: 1200, height: 630, alt: `${site.name} — ${site.slogan}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/brand/banner.png"],
    },
  };
}
