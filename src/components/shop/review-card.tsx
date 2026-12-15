"use client";

import { Rating } from "@/components/shop/rating";
import { useI18n } from "@/i18n/context";
import type { Review } from "@/lib/types";

export function ReviewCard({ review, product }: { review: Review; product?: string }) {
  const { t } = useI18n();
  const sample = review.placeholder;
  return (
    <figure className="flex h-full flex-col bg-card p-8 ring-1 ring-linen">
      <Rating value={review.rating} />
      {sample && <p className="mt-3 w-fit bg-sand px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-cocoa">{t.shop.review.sample}</p>}
      <blockquote className="mt-4 flex-1 font-serif text-xl leading-snug">{t.shop.review.quote(sample ? t.shop.review.sampleBody : review.body)}</blockquote>
      <figcaption className="mt-6 text-sm text-cocoa">
        {sample ? t.shop.review.sampleAuthor(review.author.split(" ").pop() ?? "") : review.author}
        {review.verified && t.shop.review.verified}
        {product && <> · {product}</>}
      </figcaption>
    </figure>
  );
}
