"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/stores/cart";
import { useI18n } from "@/i18n/context";
import { firstInStock } from "@/components/shop/product-card";
import type { Bundle, Product } from "@/lib/types";

export function BundleOffer({ bundle, products }: { bundle: Bundle; products: Product[] }) {
  const { t, price } = useI18n();
  const add = useCart((s) => s.add);
  const total = products.reduce((s, p) => s + p.price, 0);
  const discounted = total * (1 - bundle.discountPercent / 100);
  return (
    <div className="flex flex-col justify-between bg-espresso p-8 text-ivory sm:p-10">
      <div>
        <p className="eyebrow text-gold">{t.shop.bundle.eyebrow(bundle.discountPercent)}</p>
        <h3 className="mt-4 text-4xl">{t.shop.bundleNames[bundle.id] ?? bundle.name}</h3>
        <ul className="mt-6 space-y-2 text-sm text-ivory/85">
          {products.map((p) => (
            <li key={p.id} className="flex items-center gap-2">
              <Check className="size-4 text-gold" aria-hidden /> {p.name}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-10">
        <p className="font-serif text-3xl tabular-nums">
          {price(discounted)} <s className="ml-2 text-lg text-ivory/60">{price(total)}</s>
        </p>
        <Button variant="gold" className="mt-5 w-full" onClick={() => products.forEach((p) => { const v = firstInStock(p); if (v) add(p.id, v.id); })}>
          {t.shop.bundle.add}
        </Button>
        <p className="mt-3 text-xs text-ivory/70">{t.shop.bundle.note}</p>
      </div>
    </div>
  );
}
