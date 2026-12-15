"use client";

import { ReviewCard } from "@/components/shop/review-card";
import { SectionHeading } from "@/components/shop/section-heading";
import { useDb } from "@/stores/db";
import { getProductById, reviews as seed } from "@/data/catalog";
import { useMounted } from "@/hooks/use-mounted";
import { useI18n } from "@/i18n/context";

export function HomeReviews() {
  const { locale, t } = useI18n();
  const stored = useDb((s) => s.reviews);
  const reviews = (useMounted() ? stored : seed).filter((r) => r.status === "approved").slice(0, 3);
  return (
    <section aria-labelledby="reviews-title" className="container-luxe py-20 lg:py-28">
      <SectionHeading id="reviews-title" eyebrow={t.home.reviews.eyebrow} title={t.home.reviews.title} />
      {reviews.length === 0 ? (
        <p className="mt-10 text-cocoa">{t.home.reviews.empty}</p>
      ) : (
        <ul className="mt-12 grid gap-4 md:grid-cols-3 sm:gap-6">
          {reviews.map((r) => (
            <li key={r.id} className="reveal">
              <ReviewCard
                review={r.placeholder ? { ...r, title: t.home.reviews.sampleTitle, body: t.home.reviews.sampleBody } : r}
                product={getProductById(r.productId, locale)?.name}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
