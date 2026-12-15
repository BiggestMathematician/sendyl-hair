"use client";

import Link from "@/i18n/link";
import { Lock, Trash2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ProductVisual } from "@/components/brand/product-visual";
import { Quantity } from "@/components/shop/quantity";
import { FreeShippingMeter } from "@/components/shop/free-shipping-meter";
import { OrderSummary } from "@/components/shop/order-summary";
import { PromoField } from "@/components/shop/promo-field";
import { ProductGrid } from "@/components/shop/product-grid";
import { lineName, useCartDetails } from "@/components/shop/cart-drawer";
import { useCart } from "@/stores/cart";
import { useMounted } from "@/hooks/use-mounted";
import { useI18n } from "@/i18n/context";
import { variantLabel } from "@/data/catalog";
import { productHref } from "@/lib/routes";

export function CartPage() {
  const mounted = useMounted();
  const { t, price } = useI18n();
  const c = t.shop.cart;
  const { setQuantity, remove } = useCart();
  const { items, suggestions, totals } = useCartDetails();

  return (
    <div className="container-luxe min-h-svh py-14 lg:py-20">
      <h1 className="text-5xl">{c.title}</h1>
      {!mounted ? null : items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-3xl">{c.empty}</p>
          <Link href="/perruques/" className={`${buttonVariants()} mt-8`}>{c.discover}</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_24rem]">
          <div>
            <FreeShippingMeter gap={totals.freeShippingGap} className="mb-6" />
            <ul className="divide-y divide-linen border-y border-linen">
              {items.map(({ product, variant, quantity }) => (
                <li key={variant.id} className="flex gap-5 py-6">
                  <Link href={productHref(product)} className="w-24 shrink-0 sm:w-32">
                    <ProductVisual visual={product.visuals[0]} />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-4">
                      <div>
                        <h2 className="font-serif text-2xl">{product.name}</h2>
                        <p className="text-sm text-cocoa">{variantLabel(product, variant)}</p>
                        <p className="text-sm text-cocoa">{product.shortDescription}</p>
                        <p className="mt-1 text-sm text-cocoa">{c.unit(price(variant.price))}</p>
                      </div>
                      <p className="tabular-nums">{price(variant.price * quantity)}</p>
                    </div>
                    <div className="mt-auto flex items-center gap-3 pt-4">
                      <Quantity value={quantity} max={Math.max(1, variant.stock)} label={lineName(product, variant)} onChange={(v) => setQuantity(variant.id, v)} />
                      <button type="button" onClick={() => remove(variant.id)} className="flex h-10 items-center gap-2 px-2 text-sm text-cocoa hover:text-espresso">
                        <Trash2 className="size-4" aria-hidden strokeWidth={1.4} /> {c.remove}<span className="sr-only"> {lineName(product, variant)}</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <aside aria-label={c.summary} className="h-fit space-y-6 bg-card p-6 ring-1 ring-linen lg:sticky lg:top-28">
            <PromoField />
            <OrderSummary />
            <Link href="/commande/" className={`${buttonVariants({ size: "lg" })} w-full`}>
              <Lock aria-hidden /> {c.checkout}
            </Link>
            <p className="text-center text-xs text-cocoa">{c.secure}</p>
          </aside>
        </div>
      )}
      {mounted && suggestions.length > 0 && (
        <section aria-labelledby="cart-reco" className="mt-20">
          <h2 id="cart-reco" className="text-4xl">{c.reco}</h2>
          <ProductGrid products={suggestions} className="mt-10" />
        </section>
      )}
    </div>
  );
}
