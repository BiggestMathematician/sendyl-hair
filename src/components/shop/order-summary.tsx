import { formatPrice } from "@/lib/site";
import type { Totals } from "@/lib/pricing";

export function OrderSummary({ totals, shippingKnown = true }: { totals: Totals; shippingKnown?: boolean }) {
  const rows: [string, string, boolean?][] = [
    ["Sous-total", formatPrice(totals.subtotal)],
    ...(totals.bundleDiscount ? [["Offre groupée", `−${formatPrice(totals.bundleDiscount)}`, true] as [string, string, boolean]] : []),
    ...(totals.promoDiscount ? [["Code promo", `−${formatPrice(totals.promoDiscount)}`, true] as [string, string, boolean]] : []),
    ["Livraison", !shippingKnown ? "Calculée à l'étape suivante" : totals.shipping === 0 ? "Offerte" : formatPrice(totals.shipping)],
  ];
  return (
    <dl className="space-y-3 text-sm">
      {rows.map(([k, v, accent]) => (
        <div key={k} className={accent ? "flex justify-between text-mocha-deep" : "flex justify-between"}>
          <dt>{k}</dt>
          <dd className="tabular-nums">{v}</dd>
        </div>
      ))}
      <div className="flex justify-between border-t border-linen pt-4 font-serif text-2xl">
        <dt>Total <span className="font-sans text-xs text-cocoa">TTC</span></dt>
        <dd className="tabular-nums">{formatPrice(totals.total)}</dd>
      </div>
    </dl>
  );
}
