"use client";

import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

export function Price({ price: value, compareAt, from, className }: { price: number; compareAt?: number; from?: boolean; className?: string }) {
  const { t, price } = useI18n();
  const onSale = compareAt && compareAt > value;
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2 tabular-nums", from && "justify-end", className)}>
      {from && <span className="w-full whitespace-nowrap text-right text-[0.75em] text-cocoa">{t.shop.price.from}</span>}
      {onSale ? (
        <>
          <span className="sr-only">{t.shop.price.sale}</span>
          <span className="whitespace-nowrap text-mocha-deep">{price(value)}</span>
          <span className="sr-only">{t.shop.price.instead}</span>
          <s className="whitespace-nowrap text-[0.85em] text-cocoa">{price(compareAt)}</s>
        </>
      ) : (
        <span className="whitespace-nowrap">{price(value)}</span>
      )}
    </p>
  );
}
