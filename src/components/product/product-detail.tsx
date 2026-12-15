"use client";

import { useState, useSyncExternalStore } from "react";
import { Gallery } from "@/components/product/gallery";
import { BuyBox } from "@/components/product/buy-box";
import { ProductReviews } from "@/components/product/reviews";
import { ProductGrid } from "@/components/shop/product-grid";
import { SectionHeading } from "@/components/shop/section-heading";
import { useCatalog, useProduct } from "@/hooks/use-catalog";
import { useI18n } from "@/i18n/context";
import type { Product } from "@/lib/types";

const noop = () => () => {};
const readVariant = () => new URLSearchParams(location.search).get("variante");

// Variante choisie : clic, sinon ?variante= de l'URL, sinon première en stock
function useVariant(product: Product) {
  const fromUrl = useSyncExternalStore(noop, readVariant, () => null);
  const [picked, setPicked] = useState<string>();
  const { variants } = product;
  const variant = variants.find((v) => v.id === (picked ?? fromUrl)) ?? variants.find((v) => v.stock > 0) ?? variants[0];
  const select = (id: string) => {
    setPicked(id);
    const params = new URLSearchParams(location.search);
    params.set("variante", id);
    history.replaceState(null, "", `?${params}`);
  };
  return [variant, select] as const;
}

export function ProductDetail({ product: base }: { product: Product }) {
  const { t } = useI18n();
  const product = useProduct(base);
  const catalog = useCatalog();
  const [variant, select] = useVariant(product);
  const complementary = (product.complementary ?? []).map((id) => catalog.find((p) => p.id === id)).filter((p): p is Product => !!p);
  const similar = catalog
    .filter((p) => p.id !== product.id && p.category === product.category && (p.collection === product.collection || p.texture === product.texture || p.color === product.color))
    .slice(0, 4);

  return (
    <>
      <div className="grid gap-10 pb-16 pt-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <Gallery product={product} tone={variant.color} />
        <BuyBox product={product} variant={variant} onSelect={select} />
      </div>
      {complementary.length > 0 && (
        <section aria-labelledby="complete" className="border-t border-linen py-20">
          <SectionHeading id="complete" eyebrow={t.product.complementary.eyebrow} title={t.product.complementary.title} />
          <ProductGrid products={complementary} className="mt-10" />
        </section>
      )}
      <ProductReviews product={product} />
      {similar.length > 0 && (
        <section aria-labelledby="similar" className="border-t border-linen py-20">
          <SectionHeading id="similar" eyebrow={t.product.similar.eyebrow} title={t.product.similar.title} />
          <ProductGrid products={similar} className="mt-10" />
        </section>
      )}
    </>
  );
}
