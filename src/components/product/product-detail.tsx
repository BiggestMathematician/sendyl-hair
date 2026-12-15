"use client";

import { Gallery } from "@/components/product/gallery";
import { BuyBox } from "@/components/product/buy-box";
import { ProductReviews } from "@/components/product/reviews";
import { ProductGrid } from "@/components/shop/product-grid";
import { SectionHeading } from "@/components/shop/section-heading";
import { useCatalog, useProduct } from "@/hooks/use-catalog";
import type { Product } from "@/lib/types";

export function ProductDetail({ product: base }: { product: Product }) {
  const product = useProduct(base);
  const catalog = useCatalog();
  const complementary = (product.complementary ?? []).map((id) => catalog.find((p) => p.id === id)).filter((p): p is Product => !!p);
  const similar = catalog
    .filter((p) => p.id !== product.id && p.category === product.category && (p.collection === product.collection || p.texture === product.texture || p.color === product.color))
    .slice(0, 4);

  return (
    <>
      <div className="grid gap-10 pb-16 pt-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <Gallery product={product} />
        <BuyBox product={product} />
      </div>
      {complementary.length > 0 && (
        <section aria-labelledby="complete" className="border-t border-linen py-20">
          <SectionHeading id="complete" eyebrow="Ventes complémentaires" title="Complétez votre rituel" />
          <ProductGrid products={complementary} className="mt-10" />
        </section>
      )}
      <ProductReviews product={product} />
      {similar.length > 0 && (
        <section aria-labelledby="similar" className="border-t border-linen py-20">
          <SectionHeading id="similar" eyebrow="Dans le même esprit" title="Vous aimerez aussi" />
          <ProductGrid products={similar} className="mt-10" />
        </section>
      )}
    </>
  );
}
