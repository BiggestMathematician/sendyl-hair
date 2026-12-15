"use client";

import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

export function Price({ price: value, compareAt, from, className }: { price: number; compareAt?: number; from?: boolean; className?: string }) {
  const { t, price } = useI18n();
  const onSale = compareAt && compareAt > value;
  return (
    <p className={cn("flex items-baseline gap-2 tabular-nums", className)}>
      {from && <span>{t.shop.price.from}</span>}
      {onSale ? (
        <>
          <span className="sr-only">{t.shop.price.sale}</span>
          <span className="text-mocha-deep">{price(value)}</span>
          <span className="sr-only">{t.shop.price.instead}</span>
          <s className="text-[0.85em] text-cocoa">{price(compareAt)}</s>
        </>
      ) : (
        <span>{price(value)}</span>
      )}
    </p>
  );
}
