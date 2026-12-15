import type { MetadataRoute } from "next";
import { getCollections, getProducts } from "@/data/catalog";
import { locales, localize } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const pages = ["/", "/perruques/", "/soins/", "/nouveautes/", "/meilleures-ventes/", "/a-propos/", "/contact/", "/faq/", "/livraison-retours/", "/mentions-legales/", "/cgv/", "/confidentialite/", "/plan-du-site/", "/compte/accessibilite/"];

// Une entrée par page et par langue, avec ses alternatives hreflang
const entry = (path: string, extra: Partial<MetadataRoute.Sitemap[number]> = {}) =>
  locales.map((locale) => ({
    url: `${siteUrl}${localize(locale, path)}`,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}${localize(l, path)}`])) },
    ...extra,
  }));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.flatMap((p) => entry(p, { changeFrequency: "weekly", priority: p === "/" ? 1 : 0.6 })),
    ...getCollections("fr").flatMap((c) => entry(`/collections/${c.slug}/`, { priority: 0.7 })),
    ...getProducts("fr").flatMap((p) => entry(`/produit/${p.slug}/`, { lastModified: p.publishedAt, priority: 0.8 })),
  ];
}
