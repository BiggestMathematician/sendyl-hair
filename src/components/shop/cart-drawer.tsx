"use client";

import Link from "@/i18n/link";
import { useMemo } from "react";
import { Lock, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";
import { ProductVisual } from "@/components/brand/product-visual";
import { Quantity } from "@/components/shop/quantity";
import { FreeShippingMeter } from "@/components/shop/free-shipping-meter";
import { firstInStock } from "@/components/shop/product-card";
import { useCart } from "@/stores/cart";
import { useCatalog } from "@/hooks/use-catalog";
import { useI18n } from "@/i18n/context";
import { variantLabel } from "@/data/catalog";
import { computeTotals, resolveLines } from "@/lib/pricing";
import { productHref } from "@/lib/routes";
import type { Product, Variant } from "@/lib/types";
import { cn } from "@/lib/utils";

// Nom accessible d'une ligne : produit et variante
export const lineName = (p: Product, v: Variant) => [p.name, variantLabel(p, v)].filter(Boolean).join(" · ");

export function useCartDetails() {
  const catalog = useCatalog();
  const lines = useCart((s) => s.lines);
  return useMemo(() => {
    const items = resolveLines(lines, catalog);
    const ids = new Set(lines.map((l) => l.productId));
    const suggestions = [...new Set(items.flatMap((i) => i.product.complementary ?? []))]
      .filter((id) => !ids.has(id))
      .map((id) => catalog.find((p) => p.id === id)!)
      .filter((p) => p && firstInStock(p))
      .slice(0, 3);
    return { items, suggestions, catalog, totals: computeTotals(lines, catalog) };
  }, [lines, catalog]);
}

export function CartDrawer() {
  const { open, setOpen, setQuantity, remove, add } = useCart();
  const { items, suggestions, totals } = useCartDetails();
  const { t, price } = useI18n();
  const d = t.shop.drawer;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="w-full bg-ivory p-0 sm:max-w-md">
        <SheetHeader className="border-b border-linen px-6 py-5">
          <SheetTitle className="font-serif text-2xl">{d.title}</SheetTitle>
          <SheetDescription>
            {totals.count === 0 ? d.empty : d.count(totals.count)}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6">
          {totals.count > 0 && <FreeShippingMeter gap={totals.freeShippingGap} className="py-5" />}
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-2xl">{d.nothing}</p>
              <p className="mt-2 text-sm text-cocoa">{d.discover}</p>
              <Link href="/perruques/" onClick={() => setOpen(false)} className={cn(buttonVariants({ variant: "outline" }), "mt-6")}>
                {d.explore}
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-linen">
              {items.map(({ product, variant, quantity }) => (
                <li key={variant.id} className="flex gap-4 py-5">
                  <Link href={productHref(product)} onClick={() => setOpen(false)} className="w-20 shrink-0">
                    <ProductVisual visual={product.visuals[0]} />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <div>
                        <p className="font-serif text-lg leading-tight">{product.name}</p>
                        <p className="text-xs text-cocoa">{variantLabel(product, variant)}</p>
                        <p className="text-xs text-cocoa">{product.shortDescription}</p>
                      </div>
                      <p className="text-sm tabular-nums">{price(variant.price * quantity)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <Quantity value={quantity} max={Math.max(1, variant.stock)} label={lineName(product, variant)} onChange={(v) => setQuantity(variant.id, v)} />
                      <button
                        type="button"
                        onClick={() => remove(variant.id)}
                        aria-label={d.remove(lineName(product, variant))}
                        className="grid size-10 place-items-center text-cocoa hover:text-espresso"
                      >
                        <Trash2 className="size-4" strokeWidth={1.4} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {suggestions.length > 0 && (
            <section aria-labelledby="cart-upsell" className="border-t border-linen py-6">
              <h3 id="cart-upsell" className="eyebrow mb-4">{d.upsell}</h3>
              <ul className="space-y-3">
                {suggestions.map((p) => (
                  <li key={p.id} className="flex items-center gap-3">
                    <ProductVisual visual={p.visuals[0]} className="w-12" />
                    <div className="flex-1 text-sm">
                      <p className="font-medium">{p.name}</p>
                      <p className="text-cocoa">{price(p.price)}</p>
                    </div>
                    <button type="button" onClick={() => add(p.id, firstInStock(p)!.id)} className={buttonVariants({ variant: "outline", size: "sm" })}>
                      {d.add}<span className="sr-only"> {p.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="gap-3 border-t border-linen bg-ivory px-6 py-5">
            <div className="flex justify-between text-sm">
              <span>{t.shop.summary.subtotal}</span>
              <span className="tabular-nums">{price(totals.subtotal)}</span>
            </div>
            {totals.bundleDiscount > 0 && (
              <div className="flex justify-between text-sm text-mocha-deep">
                <span>{d.bundle}</span>
                <span className="tabular-nums">−{price(totals.bundleDiscount)}</span>
              </div>
            )}
            <p className="text-xs text-cocoa">{d.later}</p>
            <Link href="/commande/" onClick={() => setOpen(false)} className={buttonVariants({ size: "lg" })}>
              <Lock aria-hidden /> {d.checkout}
            </Link>
            <Link href="/panier/" onClick={() => setOpen(false)} className="text-center text-sm underline underline-offset-4">
              {d.viewCart}
            </Link>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
