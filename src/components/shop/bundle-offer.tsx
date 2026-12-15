"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/stores/cart";
import { formatPrice } from "@/lib/site";
import type { Bundle, Product } from "@/lib/types";

export function BundleOffer({ bundle, products }: { bundle: Bundle; products: Product[] }) {
  const add = useCart((s) => s.add);
  const total = products.reduce((s, p) => s + p.price, 0);
  const price = total * (1 - bundle.discountPercent / 100);
  return (
    <div className="flex flex-col justify-between bg-espresso p-8 text-ivory sm:p-10">
      <div>
        <p className="eyebrow text-gold">Offre groupée · −{bundle.discountPercent} %</p>
        <h3 className="mt-4 text-4xl">{bundle.name}</h3>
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
          {formatPrice(price)} <s className="ml-2 text-lg text-ivory/60">{formatPrice(total)}</s>
        </p>
        <Button variant="gold" className="mt-5 w-full" onClick={() => products.forEach((p) => add(p.id))}>
          Ajouter le rituel au panier
        </Button>
        <p className="mt-3 text-xs text-ivory/70">La remise s’applique automatiquement au panier.</p>
      </div>
    </div>
  );
}
