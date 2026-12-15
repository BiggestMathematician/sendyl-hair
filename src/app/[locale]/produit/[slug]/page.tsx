import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductDetail } from "@/components/product/product-detail";
import { JsonLd } from "@/components/seo/json-ld";
import { getCollections, getProduct, productSlugs, variantLabel, visualsFor } from "@/data/catalog";
import { localize, ogLocale } from "@/i18n/config";
import { alternates, getI18n } from "@/i18n/server";
import { siteUrl } from "@/lib/site";
import type { Variant } from "@/lib/types";

export const dynamicParams = false;
export const generateStaticParams = () => productSlugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/[locale]/produit/[slug]">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  const p = getProduct((await params).slug, locale);
  if (!p) return {};
  const title = p.category === "perruque" ? t.product.meta.wigTitle(p.name, p.shortDescription) : p.name;
  return {
    title,
    description: p.description,
    alternates: alternates(locale, `/produit/${p.slug}/`),
    openGraph: { title, description: p.description, locale: ogLocale[locale], images: [{ url: `/textures/${p.visuals[0].src}.webp`, width: 800, height: 1000 }] },
  };
}

const availability = (stock: number) => (stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock");
const image = (src: string) => `${siteUrl}/textures/${src}.webp`;

export default async function Page({ params }: PageProps<"/[locale]/produit/[slug]">) {
  const { locale, t } = await getI18n(params);
  const p = getProduct((await params).slug, locale);
  if (!p) notFound();
  const url = `${siteUrl}${localize(locale, `/produit/${p.slug}/`)}`;
  const parent = p.category === "perruque"
    ? { href: `/collections/${p.collection}/`, label: getCollections(locale).find((c) => c.slug === p.collection)?.name ?? t.common.nav.wigs }
    : { href: "/soins/", label: t.common.nav.care };
  const offer = (v: Variant, href: string) => ({
    "@type": "Offer",
    url: href,
    priceCurrency: "EUR",
    price: v.price.toFixed(2),
    availability: availability(v.stock),
    itemCondition: "https://schema.org/NewCondition",
  });
  const base = { name: p.name, description: p.description, brand: { "@type": "Brand", name: "SENDYL Hair" }, image: p.visuals.map((v) => image(v.src)) };
  // Une seule variante : Product simple ; sinon ProductGroup et une offre par variante
  const variant = (v: Variant) => ({
    "@type": "Product",
    sku: v.sku,
    name: `${p.name} · ${variantLabel(p, v)}`,
    color: p.colors.find((c) => c.tone === v.color)?.name,
    size: v.lengthInches ? `${v.lengthInches}"` : undefined,
    image: v.color ? image(visualsFor(p, v.color, 1, locale)[0].src) : undefined,
    offers: offer(v, `${url}?variante=${v.id}`),
  });
  const data = p.variants.length > 1
    ? {
        "@type": "ProductGroup",
        ...base,
        url,
        productGroupID: p.id,
        variesBy: [p.colors.length > 0 && "https://schema.org/color", p.lengths.length > 0 && "https://schema.org/size"].filter(Boolean),
        hasVariant: p.variants.map(variant),
      }
    : { "@type": "Product", ...base, sku: p.variants[0].sku, offers: offer(p.variants[0], url) };

  return (
    <div className="container-luxe pt-8 max-lg:pb-20">
      <Breadcrumbs items={[parent, { href: `/produit/${p.slug}/`, label: p.name }]} />
      <ProductDetail product={p} />
      <JsonLd data={{ "@context": "https://schema.org", ...data }} />
    </div>
  );
}
