import { bundles } from "@/data/catalog";
import { methodById, VAT_RATE, zoneOf } from "@/data/shipping";
import type { CartLine, Product, PromoCode, Variant } from "@/lib/types";

export interface Totals {
  subtotal: number;
  bundleDiscount: number;
  promoDiscount: number;
  shipping: number;
  exportDeduction: number;
  vat: number;
  total: number;
  freeShippingGap: number;
  count: number;
}

const round = (n: number) => Math.round(n * 100) / 100;

export const findVariant = (catalog: Product[], line: Pick<CartLine, "productId" | "variantId">) => {
  const product = catalog.find((p) => p.id === line.productId);
  const variant = product?.variants.find((v) => v.id === line.variantId);
  return product && variant ? { product, variant } : undefined;
};

export const resolveLines = (lines: CartLine[], catalog: Product[]) =>
  lines.flatMap((l) => {
    const found = findVariant(catalog, l);
    return found ? [{ ...l, ...found } as CartLine & { product: Product; variant: Variant }] : [];
  });

// Tous les montants du catalogue sont TTC (TVA française) ; l'export est facturé hors taxes
export function computeTotals(
  lines: CartLine[],
  catalog: Product[],
  { promo, country = "FR", methodId }: { promo?: PromoCode; country?: string; methodId?: string } = {},
): Totals {
  const priced = resolveLines(lines, catalog);
  const subtotal = round(priced.reduce((s, l) => s + l.variant.price * l.quantity, 0));
  const count = priced.reduce((s, l) => s + l.quantity, 0);

  const bundleDiscount = round(
    bundles.reduce((sum, b) => {
      const inCart = b.productIds.every((id) => priced.some((l) => l.productId === id));
      if (!inCart) return sum;
      const base = b.productIds.reduce((s, id) => s + (priced.find((l) => l.productId === id)?.variant.price ?? 0), 0);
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

  const zone = zoneOf(country);
  const method = methodById(methodId ?? "") ?? undefined;
  const freeShip = (zone.freeFrom !== undefined && subtotal >= zone.freeFrom) || (eligible && promo.kind === "free-shipping" && zone.id === "fr");
  const shipping = count === 0 || !method ? 0 : freeShip && method.kind !== "express" ? 0 : method.price;

  const gross = Math.max(0, afterBundle - promoDiscount + shipping);
  const exportDeduction = zone.vat === "export" ? round(gross - gross / (1 + VAT_RATE)) : 0;
  const total = round(gross - exportDeduction);

  return {
    subtotal,
    bundleDiscount,
    promoDiscount,
    shipping,
    exportDeduction,
    vat: zone.vat === "included" ? round(total - total / (1 + VAT_RATE)) : 0,
    total,
    freeShippingGap: round(Math.max(0, (zone.freeFrom ?? 0) - subtotal)),
    count,
  };
}
