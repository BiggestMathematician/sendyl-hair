import { Rating } from "@/components/shop/rating";
import type { Review } from "@/lib/types";

export function ReviewCard({ review, product }: { review: Review; product?: string }) {
  return (
    <figure className="flex h-full flex-col bg-card p-8 ring-1 ring-linen">
      <Rating value={review.rating} />
      {review.placeholder && <p className="mt-3 w-fit bg-sand px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-cocoa">Avis exemple</p>}
      <blockquote className="mt-4 flex-1 font-serif text-xl leading-snug">« {review.body} »</blockquote>
      <figcaption className="mt-6 text-sm text-cocoa">
        {review.author}
        {review.verified && " · Achat vérifié"}
        {product && <> · {product}</>}
      </figcaption>
    </figure>
  );
}
