import type { MetadataRoute } from "next";
import { collections, products } from "@/data/catalog";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "perruques/", "soins/", "nouveautes/", "meilleures-ventes/", "a-propos/", "contact/", "faq/", "livraison-retours/", "mentions-legales/", "cgv/", "confidentialite/", "plan-du-site/", "compte/accessibilite/"];
  return [
    ...pages.map((p) => ({ url: `${siteUrl}/${p}`, changeFrequency: "weekly" as const, priority: p ? 0.6 : 1 })),
    ...collections.map((c) => ({ url: `${siteUrl}/collections/${c.slug}/`, priority: 0.7 })),
    ...products.map((p) => ({ url: `${siteUrl}/produit/${p.slug}/`, lastModified: p.publishedAt, priority: 0.8 })),
  ];
}
