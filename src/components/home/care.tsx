"use client";

import { bundles, careProducts, getProductById } from "@/data/catalog";
import { ProductGrid } from "@/components/shop/product-grid";
import { SectionHeading } from "@/components/shop/section-heading";
import { BundleOffer } from "@/components/shop/bundle-offer";

export function CareSection() {
  return (
    <section aria-labelledby="care-title" className="container-luxe py-20 lg:py-28">
      <SectionHeading id="care-title" eyebrow="Soins & accessoires" title="Le rituel SENDYL" href="/soins/" cta="Tous les soins" />
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_2fr]">
        <BundleOffer bundle={bundles[0]} products={bundles[0].productIds.map((id) => getProductById(id)!)} />
        <ProductGrid products={careProducts.slice(0, 4)} className="lg:grid-cols-2 xl:grid-cols-4" />
      </div>
    </section>
  );
}
