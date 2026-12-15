"use client";

import { ReviewCard } from "@/components/shop/review-card";
import { SectionHeading } from "@/components/shop/section-heading";
import { useDb } from "@/stores/db";
import { getProductById, reviews as seed } from "@/data/catalog";
import { useMounted } from "@/hooks/use-mounted";

export function HomeReviews() {
  const stored = useDb((s) => s.reviews);
  const reviews = (useMounted() ? stored : seed).filter((r) => r.status === "approved").slice(0, 3);
  return (
    <section aria-labelledby="reviews-title" className="container-luxe py-20 lg:py-28">
      <SectionHeading id="reviews-title" eyebrow="Elles en parlent" title="Avis clientes" />
      {reviews.length === 0 ? (
        <p className="mt-10 text-cocoa">Les premiers avis vérifiés apparaîtront ici.</p>
      ) : (
        <ul className="mt-12 grid gap-4 md:grid-cols-3 sm:gap-6">
          {reviews.map((r) => (
            <li key={r.id} className="reveal">
              <ReviewCard review={r} product={getProductById(r.productId)?.name} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
