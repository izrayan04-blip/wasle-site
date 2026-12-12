import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/realisations",
    "/recrutement",
    "/contact",
    "/mentions-legales",
    "/politique-confidentialite",
  ];
  const now = new Date();
  // Les réalisations évoluent avec les démos : rafraîchies plus souvent.
  const live = ["/realisations"];
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: path === "" || live.includes(path) ? "monthly" : "yearly",
    priority: path === "" ? 1 : ["/contact", "/realisations"].includes(path) ? 0.8 : 0.5,
  }));
}
