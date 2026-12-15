"use client";

import { useState } from "react";
import { Lock, RotateCcw, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Price } from "@/components/shop/price";
import { Rating } from "@/components/shop/rating";
import { StockStatus } from "@/components/shop/stock-status";
import { Quantity } from "@/components/shop/quantity";
import { useI18n } from "@/i18n/context";
import { site } from "@/lib/site";
import { useCart } from "@/stores/cart";
import type { Product, Variant } from "@/lib/types";
import { cn } from "@/lib/utils";

const radio = "peer sr-only";
const focus = "peer-focus-visible:outline-2 peer-focus-visible:outline-espresso";

interface BuyBoxProps {
  product: Product;
  variant: Variant;
  onSelect: (variantId: string) => void;
  rating?: { value: number; count: number };
}

export function BuyBox({ product, variant, onSelect, rating }: BuyBoxProps) {
  const { t, price } = useI18n();
  const add = useCart((s) => s.add);
  const [qty, setQty] = useState(1);
  const soldOut = variant.stock <= 0;
  const colorName = product.colors.find((c) => c.tone === variant.color)?.name;
  const find = (color?: string, length?: number) => product.variants.find((v) => v.color === color && v.lengthInches === length);
  // Garde l'autre option si la combinaison existe, sinon première variante correspondante
  const pick = (color: string | undefined, length: number | undefined, fallback: (v: Variant) => boolean) => {
    const next = find(color, length) ?? product.variants.find(fallback);
    if (next) onSelect(next.id);
    setQty(1);
  };
  const out = (color?: string, length?: number) => (find(color, length)?.stock ?? 0) <= 0;

  const facts = [
    product.texture && [t.product.facts.texture, t.common.labels.texture[product.texture]],
    product.wigType && [t.product.facts.type, t.common.labels.wigType[product.wigType]],
    product.laceType && [t.product.facts.lace, t.common.labels.laceType[product.laceType]],
    product.density && [t.product.facts.density, product.density],
    product.volume && [t.product.facts.volume, product.volume],
  ].filter(Boolean) as [string, string][];

  return (
    <div className="lg:sticky lg:top-28">
      <p className="eyebrow">{t.product.category[product.category]} · {product.shortDescription.split("·")[0]}</p>
      <h1 className="mt-3 text-5xl sm:text-6xl">{product.name}</h1>
      {rating && <Rating value={rating.value} count={rating.count} className="mt-3" />}
      <Price price={variant.price} compareAt={variant.compareAtPrice} className="mt-5 font-serif text-3xl" />
      <p className="mt-5 text-cocoa">{product.description}</p>

      {product.colors.length > 0 && (
        <fieldset className="mt-6">
          <legend className="text-sm">
            {t.product.color} <span aria-hidden className="text-cocoa">· {colorName}</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {product.colors.map((c) => (
              <label key={c.tone} className="relative cursor-pointer">
                <input type="radio" name={`${product.id}-color`} checked={variant.color === c.tone} onChange={() => pick(c.tone, variant.lengthInches, (v) => v.color === c.tone)} className={radio} />
                <span
                  aria-hidden
                  className={cn("block size-8 rounded-full ring-1 ring-linen ring-offset-2 ring-offset-ivory transition peer-checked:ring-2 peer-checked:ring-espresso peer-focus-visible:outline-offset-4", focus)}
                  style={{ background: c.hex }}
                />
                {out(c.tone, variant.lengthInches) && (
                  <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[1.5px] w-9 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-ivory" />
                )}
                <span className="sr-only">{c.name}{out(c.tone, variant.lengthInches) && ` (${t.product.unavailable})`}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {product.lengths.length > 0 && (
        <fieldset className="mt-6">
          <legend className="text-sm">
            {t.product.length} <span aria-hidden className="text-cocoa">· {variant.lengthInches && t.product.lengthValue(variant.lengthInches)}</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.lengths.map((len) => (
              <label key={len} className="cursor-pointer">
                <input type="radio" name={`${product.id}-length`} checked={variant.lengthInches === len} onChange={() => pick(variant.color, len, (v) => v.lengthInches === len)} className={radio} />
                <span
                  className={cn(
                    "grid h-10 min-w-14 place-items-center border border-input px-3 text-sm tabular-nums transition hover:border-espresso peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-ivory peer-focus-visible:outline-offset-2",
                    focus,
                    out(variant.color, len) && "text-cocoa line-through",
                  )}
                >
                  {len}&quot;
                  {out(variant.color, len) && <span className="sr-only"> ({t.product.unavailable})</span>}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-linen bg-linen text-sm">
        {facts.map(([k, v]) => (
          <div key={k} className="bg-ivory p-3">
            <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-cocoa">{k}</dt>
            <dd className="mt-1">{v}</dd>
          </div>
        ))}
      </dl>

      <StockStatus stock={variant.stock} className="mt-6" />
      <p className="mt-1 text-xs text-cocoa">{t.product.sku(variant.sku)}</p>

      <div className="mt-4 flex gap-3 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-30 max-lg:border-t max-lg:border-linen max-lg:bg-ivory/95 max-lg:p-3 max-lg:backdrop-blur">
        <span className="max-sm:hidden">
          <Quantity value={qty} max={Math.max(1, variant.stock)} label={product.name} onChange={(v) => setQty(Math.max(1, v))} />
        </span>
        <Button size="lg" className="h-12 flex-1" disabled={soldOut} onClick={() => add(product.id, variant.id, qty)}>
          {soldOut ? (product.stock > 0 ? t.product.soldOutVariant : t.product.soldOut) : t.product.addToCart(price(variant.price * qty))}
        </Button>
      </div>

      <ul className="mt-6 space-y-2 text-sm text-cocoa">
        <li className="flex items-center gap-2"><Truck className="size-4" aria-hidden strokeWidth={1.4} /> {t.product.perks.shipping(price(site.freeShippingThreshold))}</li>
        <li className="flex items-center gap-2"><RotateCcw className="size-4" aria-hidden strokeWidth={1.4} /> {t.product.perks.returns}</li>
        <li className="flex items-center gap-2"><Lock className="size-4" aria-hidden strokeWidth={1.4} /> {t.product.perks.payment}</li>
      </ul>

      <h2 className="sr-only">{t.product.info}</h2>
      <Accordion className="mt-8 border-t border-linen">
        <AccordionItem value="specs">
          <AccordionTrigger className="py-5 text-[0.78rem] uppercase tracking-[0.14em]">{t.product.specs}</AccordionTrigger>
          <AccordionContent>
            <dl className="divide-y divide-linen text-sm">
              {product.specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-cocoa">{s.label}</dt>
                  <dd className="text-right">{s.value}</dd>
                </div>
              ))}
            </dl>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="care">
          <AccordionTrigger className="py-5 text-[0.78rem] uppercase tracking-[0.14em]">{t.product.care}</AccordionTrigger>
          <AccordionContent>
            <ul className="list-disc space-y-2 pl-5 text-sm text-cocoa">
              {product.care.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="shipping">
          <AccordionTrigger className="py-5 text-[0.78rem] uppercase tracking-[0.14em]">{t.product.shipping}</AccordionTrigger>
          <AccordionContent className="space-y-2 text-sm text-cocoa">
            {t.product.shippingText.map((p) => <p key={p}>{p}</p>)}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
