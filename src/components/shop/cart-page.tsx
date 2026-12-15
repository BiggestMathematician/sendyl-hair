"use client";

import Link from "next/link";
import { Lock, Trash2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ProductVisual } from "@/components/brand/product-visual";
import { Quantity } from "@/components/shop/quantity";
import { FreeShippingMeter } from "@/components/shop/free-shipping-meter";
import { OrderSummary } from "@/components/shop/order-summary";
import { PromoField, usePromo } from "@/components/shop/promo-field";
import { ProductGrid } from "@/components/shop/product-grid";
import { useCartDetails } from "@/components/shop/cart-drawer";
import { useCart } from "@/stores/cart";
import { useMounted } from "@/hooks/use-mounted";
import { computeTotals } from "@/lib/pricing";
import { formatPrice } from "@/lib/site";

export function CartPage() {
  const mounted = useMounted();
  const { setQuantity, remove, lines } = useCart();
  const { items, suggestions, catalog } = useCartDetails();
  const promo = usePromo();
  const totals = computeTotals(lines, catalog, promo);

  return (
    <div className="container-luxe min-h-svh py-14 lg:py-20">
      <h1 className="text-5xl">Votre panier</h1>
      {!mounted ? null : items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-3xl">Votre panier est vide</p>
          <Link href="/perruques/" className={`${buttonVariants()} mt-8`}>Découvrir les perruques</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_24rem]">
          <div>
            <FreeShippingMeter gap={totals.freeShippingGap} className="mb-6" />
            <ul className="divide-y divide-linen border-y border-linen">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-5 py-6">
                  <Link href={`/produit/${product.slug}/`} className="w-24 shrink-0 sm:w-32">
                    <ProductVisual visual={product.visuals[0]} />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-4">
                      <div>
                        <h2 className="font-serif text-2xl">{product.name}</h2>
                        <p className="text-sm text-cocoa">{product.shortDescription}</p>
                        <p className="mt-1 text-sm text-cocoa">{formatPrice(product.price)} l’unité</p>
                      </div>
                      <p className="tabular-nums">{formatPrice(product.price * quantity)}</p>
                    </div>
                    <div className="mt-auto flex items-center gap-3 pt-4">
                      <Quantity value={quantity} max={Math.max(1, product.stock)} label={product.name} onChange={(v) => setQuantity(product.id, v)} />
                      <button type="button" onClick={() => remove(product.id)} className="flex h-10 items-center gap-2 px-2 text-sm text-cocoa hover:text-espresso">
                        <Trash2 className="size-4" aria-hidden strokeWidth={1.4} /> Retirer<span className="sr-only"> {product.name}</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <aside aria-label="Récapitulatif" className="h-fit space-y-6 bg-card p-6 ring-1 ring-linen lg:sticky lg:top-28">
            <PromoField />
            <OrderSummary totals={totals} shippingKnown={false} />
            <Link href="/commande/" className={`${buttonVariants({ size: "lg" })} w-full`}>
              <Lock aria-hidden /> Passer commande
            </Link>
            <p className="text-center text-xs text-cocoa">Paiement sécurisé par Stripe · CB, Apple Pay, Google Pay</p>
          </aside>
        </div>
      )}
      {mounted && suggestions.length > 0 && (
        <section aria-labelledby="cart-reco" className="mt-20">
          <h2 id="cart-reco" className="text-4xl">Complétez votre rituel</h2>
          <ProductGrid products={suggestions} className="mt-10" />
        </section>
      )}
    </div>
  );
}
