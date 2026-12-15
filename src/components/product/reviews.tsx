"use client";

import { useId, useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ReviewCard } from "@/components/shop/review-card";
import { Rating } from "@/components/shop/rating";
import { reviews as seed } from "@/data/catalog";
import { useDb } from "@/stores/db";
import { useMounted } from "@/hooks/use-mounted";
import { useI18n } from "@/i18n/context";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductReviews({ product }: { product: Product }) {
  const { t } = useI18n();
  const r = t.product.reviews;
  const stored = useDb((s) => s.reviews);
  const addReview = useDb((s) => s.addReview);
  const list = (useMounted() ? stored : seed)
    .filter((x) => x.productId === product.id && x.status === "approved")
    .map((x) => (x.placeholder ? { ...x, title: r.placeholderTitle, body: r.placeholderBody, author: r.placeholderAuthor(x.author) } : x));
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [sent, setSent] = useState(false);
  const id = useId();
  const avg = list.length ? list.reduce((s, x) => s + x.rating, 0) / list.length : 0;

  return (
    <section aria-labelledby="reviews" className="border-t border-linen py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">{r.eyebrow}</p>
          <h2 id="reviews" className="mt-3 text-4xl">{r.title(product.name)}</h2>
          {list.length > 0 && <Rating value={avg} count={list.length} className="mt-3" />}
        </div>
        <Button variant="outline" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls={`${id}-form`}>
          {r.write}
        </Button>
      </div>

      {open && (
        <form
          id={`${id}-form`}
          className="mt-10 grid max-w-2xl gap-5 bg-card p-6 ring-1 ring-linen sm:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            addReview({ productId: product.id, author: String(f.get("author")), rating, title: String(f.get("title")), body: String(f.get("body")) });
            setSent(true);
            setOpen(false);
          }}
        >
          <fieldset>
            <legend className="text-sm">{r.rating}</legend>
            <div className="mt-2 flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="cursor-pointer">
                  <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} className="peer sr-only" />
                  <Star aria-hidden className={cn("size-7 text-gold-deep peer-focus-visible:outline-2", n <= rating && "fill-current")} strokeWidth={1.2} />
                  <span className="sr-only">{r.stars(n)}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-author`}>{r.author}</Label>
            <Input id={`${id}-author`} name="author" required autoComplete="given-name" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-title`}>{r.reviewTitle}</Label>
            <Input id={`${id}-title`} name="title" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-body`}>{r.body}</Label>
            <Textarea id={`${id}-body`} name="body" required minLength={20} rows={4} />
          </div>
          <p className="text-xs text-cocoa">{r.moderation}</p>
          <Button type="submit" className="w-fit">{r.submit}</Button>
        </form>
      )}
      <p role="status" className="mt-6 text-sm">{sent && r.thanks}</p>

      {list.length === 0 ? (
        <p className="mt-6 text-cocoa">{r.empty}</p>
      ) : (
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {list.map((x) => <li key={x.id}><ReviewCard review={x} /></li>)}
        </ul>
      )}
    </section>
  );
}
