"use client";

import { Check } from "lucide-react";
import { methodById, VAT_RATE, zoneOf } from "@/data/shipping";
import { useI18n } from "@/i18n/context";
import type { Order, OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const flow: OrderStatus[] = ["payee", "en-preparation", "expediee", "livree"];

// Articles avec leur variante, puis remises, livraison et TVA (ou exonération à l'export)
export function OrderLines({ order }: { order: Order }) {
  const { t, price } = useI18n();
  const o = t.account.order;
  const exported = zoneOf(order.address.country).vat === "export";
  const rows: [string, string][] = [
    ...(order.discount ? [[o.discount, `−${price(order.discount)}`] as [string, string]] : []),
    [o.shipping, order.shipping ? price(order.shipping) : o.free],
    exported ? [o.export, `−${price(order.exportDeduction)}`] : [o.vat(VAT_RATE * 100), price(order.vat)],
  ];
  return (
    <>
      <ul className="mt-6 divide-y divide-linen border-t border-linen text-sm">
        {order.lines.map((l) => (
          <li key={l.variantId} className="flex justify-between gap-4 py-2.5">
            <span>{l.quantity} × {l.name}{l.variant && <span className="text-cocoa"> · {l.variant}</span>}</span>
            <span className="tabular-nums">{price(l.unitPrice * l.quantity)}</span>
          </li>
        ))}
        {rows.map(([k, v]) => (
          <li key={k} className="flex justify-between gap-4 py-2.5 text-cocoa">
            <span>{k}</span>
            <span className="tabular-nums">{v}</span>
          </li>
        ))}
      </ul>
      {exported && <p className="mt-2 text-xs text-cocoa">{o.duties}</p>}
    </>
  );
}

export function OrderCard({ order }: { order: Order }) {
  const { t, price, date } = useI18n();
  const o = t.account.order;
  const step = flow.indexOf(order.status);
  const method = methodById(order.shippingMethod);
  return (
    <article className="bg-card p-6 ring-1 ring-linen sm:p-8">
      <header className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-serif text-2xl">{o.title(order.number)}</h2>
        <p className="text-sm text-cocoa">{date(order.createdAt)} · {price(order.total)}</p>
      </header>
      {step >= 0 ? (
        <ol aria-label={o.progress} className="mt-6 grid grid-cols-4 gap-2 text-center text-xs">
          {flow.map((s, i) => (
            <li key={s} className="flex flex-col items-center gap-2">
              <span aria-hidden className={cn("grid size-7 place-items-center rounded-full border", i <= step ? "border-espresso bg-espresso text-ivory" : "border-linen")}>
                {i <= step && <Check className="size-3.5" />}
              </span>
              <span className={i <= step ? "" : "text-cocoa"}>
                {t.account.status[s]}
                <span className="sr-only">{i <= step ? o.reached : o.upcoming}</span>
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-4 text-sm font-medium">{t.account.status[order.status]}</p>
      )}
      {order.tracking && (
        <div className="mt-6 bg-sand p-4 text-sm">
          <p>{order.tracking.carrier} · {o.trackingNumber} <strong className="font-medium">{order.tracking.number}</strong></p>
          <ul className="mt-2 space-y-1 text-cocoa">
            {order.tracking.events.map((e) => <li key={e.date}>{date(e.date)} · {e.label}</li>)}
          </ul>
        </div>
      )}
      <OrderLines order={order} />
      <p className="mt-4 text-xs text-cocoa">
        {method && `${t.checkout.kinds[method.kind]} · ${method.carrier} · `}{order.address.line1}, {order.address.postalCode} {order.address.city}
      </p>
    </article>
  );
}
