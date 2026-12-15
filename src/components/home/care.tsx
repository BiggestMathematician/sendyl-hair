"use client";

import { bundles, getProductById, shop } from "@/data/catalog";
import { ProductGrid } from "@/components/shop/product-grid";
import { SectionHeading } from "@/components/shop/section-heading";
import { BundleOffer } from "@/components/shop/bundle-offer";
import { useI18n } from "@/i18n/context";

export function CareSection() {
  const { locale, t } = useI18n();
  const bundle = { ...bundles[0], name: t.home.care.bundle };
  return (
    <section aria-labelledby="care-title" className="container-luxe py-20 lg:py-28">
      <SectionHeading id="care-title" eyebrow={t.home.care.eyebrow} title={t.home.care.title} href="/soins/" cta={t.home.care.cta} />
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_2fr]">
        <BundleOffer bundle={bundle} products={bundle.productIds.map((id) => getProductById(id, locale)!)} />
        <ProductGrid products={shop(locale).care.slice(0, 4)} className="lg:grid-cols-2 xl:grid-cols-4" />
      </div>
    </section>
  );
}
