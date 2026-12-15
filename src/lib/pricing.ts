import { bundles, shippingMethods } from "@/data/catalog";
import { site } from "@/lib/site";
import type { CartLine, Product, PromoCode } from "@/lib/types";

export interface Totals {
  subtotal: number;
  bundleDiscount: number;
  promoDiscount: number;
  shipping: number;
  total: number;
  freeShippingGap: number;
  count: number;
}

const round = (n: number) => Math.round(n * 100) / 100;

export function computeTotals(
  lines: CartLine[],
  catalog: Product[],
  promo?: PromoCode,
  shippingId = "relay",
): Totals {
  const priced = lines
    .map((l) => ({ ...l, product: catalog.find((p) => p.id === l.productId) }))
    .filter((l) => l.product);
  const subtotal = round(priced.reduce((s, l) => s + l.product!.price * l.quantity, 0));
  const count = priced.reduce((s, l) => s + l.quantity, 0);

  const bundleDiscount = round(
    bundles.reduce((sum, b) => {
      const inCart = b.productIds.every((id) => lines.some((l) => l.productId === id));
      if (!inCart) return sum;
      const base = b.productIds.reduce((s, id) => s + (catalog.find((p) => p.id === id)?.price ?? 0), 0);
      return sum + (base * b.discountPercent) / 100;
    }, 0),
  );

  const eligible = promo && promo.active && subtotal >= (promo.minSubtotal ?? 0);
  const afterBundle = subtotal - bundleDiscount;
  const promoDiscount = !eligible
    ? 0
    : promo.kind === "percent"
      ? round((afterBundle * promo.value) / 100)
      : promo.kind === "fixed"
        ? Math.min(promo.value, afterBundle)
        : 0;

  const method = shippingMethods.find((m) => m.id === shippingId) ?? shippingMethods[0];
  const freeShip = subtotal >= site.freeShippingThreshold || (eligible && promo.kind === "free-shipping");
  const shipping = count === 0 ? 0 : freeShip && method.id !== "express" ? 0 : method.price;

  return {
    subtotal,
    bundleDiscount,
    promoDiscount,
    shipping,
    total: round(Math.max(0, afterBundle - promoDiscount + shipping)),
    freeShippingGap: round(Math.max(0, site.freeShippingThreshold - subtotal)),
    count,
  };
}
