import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ProductDetail } from "@/components/product/product-detail";
import { JsonLd } from "@/components/seo/json-ld";
import { collections, getProduct, products } from "@/data/catalog";
import { asset, siteUrl } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/produit/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const title = p.category === "perruque" ? `Perruque ${p.name} · ${p.shortDescription}` : p.name;
  return {
    title,
    description: p.description,
    alternates: { canonical: `/produit/${p.slug}/` },
    openGraph: { title, description: p.description, images: [{ url: asset(`/textures/${p.visuals[0].src}.webp`), width: 800, height: 1000 }] },
  };
}

export default async function Page({ params }: PageProps<"/produit/[slug]">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const parent = p.category === "perruque"
    ? { href: `/collections/${p.collection}/`, label: collections.find((c) => c.slug === p.collection)?.name ?? "Perruques" }
    : { href: "/soins/", label: "Soins" };

  return (
    <div className="container-luxe pt-8 max-lg:pb-20">
      <Breadcrumbs items={[parent, { href: `/produit/${p.slug}/`, label: p.name }]} />
      <ProductDetail product={p} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description: p.description,
          sku: p.id,
          brand: { "@type": "Brand", name: "SENDYL Hair" },
          color: p.color !== "—" ? p.color : undefined,
          image: p.visuals.map((v) => `${siteUrl}/textures/${v.src}.webp`),
          offers: {
            "@type": "Offer",
            url: `${siteUrl}/produit/${p.slug}/`,
            priceCurrency: "EUR",
            price: p.price.toFixed(2),
            availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            itemCondition: "https://schema.org/NewCondition",
          },
        }}
      />
    </div>
  );
}
