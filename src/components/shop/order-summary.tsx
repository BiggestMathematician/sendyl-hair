"use client";

import { usePromo } from "@/components/shop/promo-field";
import { useCatalog } from "@/hooks/use-catalog";
import { useI18n } from "@/i18n/context";
import { computeTotals, type Totals } from "@/lib/pricing";
import { VAT_RATE, zoneOf } from "@/data/shipping";
import { useCart } from "@/stores/cart";

interface OrderSummaryProps {
  // Totaux déjà calculés ; sinon calculés depuis le panier, le pays et le mode de livraison
  totals?: Totals;
  shippingKnown?: boolean;
  country?: string;
  methodId?: string;
}

export function OrderSummary({ totals: given, shippingKnown, country = "FR", methodId }: OrderSummaryProps) {
  const { t, price } = useI18n();
  const lines = useCart((s) => s.lines);
  const catalog = useCatalog();
  const promo = usePromo();
  const totals = given ?? computeTotals(lines, catalog, { promo, country, methodId });
  const known = shippingKnown ?? (!!given || !!methodId);
  const exported = zoneOf(country).vat === "export";
  const s = t.shop.summary;
  const rows: [string, string, boolean?][] = [
    [s.subtotal, price(totals.subtotal)],
    ...(totals.bundleDiscount ? [[s.bundle, `−${price(totals.bundleDiscount)}`, true] as [string, string, boolean]] : []),
    ...(totals.promoDiscount ? [[s.promo, `−${price(totals.promoDiscount)}`, true] as [string, string, boolean]] : []),
    [s.shipping, !known ? s.pending : totals.shipping === 0 ? s.free : price(totals.shipping)],
    ...(totals.exportDeduction ? [[s.exportVat, `−${price(totals.exportDeduction)}`] as [string, string]] : []),
  ];
  return (
    <>
      <dl className="space-y-3 text-sm">
        {rows.map(([k, v, accent]) => (
          <div key={k} className={accent ? "flex justify-between text-mocha-deep" : "flex justify-between"}>
            <dt>{k}</dt>
            <dd className="tabular-nums">{v}</dd>
          </div>
        ))}
        <div className="flex justify-between border-t border-linen pt-4 font-serif text-2xl">
          <dt>{s.total} <span className="font-sans text-xs text-cocoa">{exported ? s.excl : s.incl}</span></dt>
          <dd className="tabular-nums">{price(totals.total)}</dd>
        </div>
        {!exported && (
          <div className="flex justify-between text-xs text-cocoa">
            <dt>{s.vat(VAT_RATE * 100)}</dt>
            <dd className="tabular-nums">{price(totals.vat)}</dd>
          </div>
        )}
      </dl>
      {exported && <p className="mt-3 text-xs text-cocoa">{s.duties}</p>}
    </>
  );
}
