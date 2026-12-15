import { Check } from "lucide-react";
import { shippingMethods } from "@/data/catalog";
import { formatPrice } from "@/lib/site";
import type { Order, OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export const statusLabels: Record<OrderStatus, string> = {
  payee: "Payée",
  "en-preparation": "En préparation",
  expediee: "Expédiée",
  livree: "Livrée",
  remboursee: "Remboursée",
  annulee: "Annulée",
};

const flow: OrderStatus[] = ["payee", "en-preparation", "expediee", "livree"];
const date = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export function OrderCard({ order }: { order: Order }) {
  const step = flow.indexOf(order.status);
  const method = shippingMethods.find((m) => m.id === order.shippingMethod);
  return (
    <article className="bg-card p-6 ring-1 ring-linen sm:p-8">
      <header className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-serif text-2xl">Commande {order.number}</h2>
        <p className="text-sm text-cocoa">{date(order.createdAt)} · {formatPrice(order.total)}</p>
      </header>
      {step >= 0 ? (
        <ol aria-label="Suivi de commande" className="mt-6 grid grid-cols-4 gap-2 text-center text-xs">
          {flow.map((s, i) => (
            <li key={s} className="flex flex-col items-center gap-2">
              <span aria-hidden className={cn("grid size-7 place-items-center rounded-full border", i <= step ? "border-espresso bg-espresso text-ivory" : "border-linen")}>
                {i <= step && <Check className="size-3.5" />}
              </span>
              <span className={i <= step ? "" : "text-cocoa"}>
                {statusLabels[s]}
                <span className="sr-only">{i <= step ? " (étape atteinte)" : " (à venir)"}</span>
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-4 text-sm font-medium">{statusLabels[order.status]}</p>
      )}
      {order.tracking && (
        <div className="mt-6 bg-sand p-4 text-sm">
          <p>{order.tracking.carrier} · n° de suivi <strong className="font-medium">{order.tracking.number}</strong></p>
          <ul className="mt-2 space-y-1 text-cocoa">
            {order.tracking.events.map((e) => <li key={e.date}>{date(e.date)} · {e.label}</li>)}
          </ul>
        </div>
      )}
      <ul className="mt-6 divide-y divide-linen border-t border-linen text-sm">
        {order.lines.map((l) => (
          <li key={l.productId} className="flex justify-between py-2.5">
            <span>{l.quantity} × {l.name}</span>
            <span className="tabular-nums">{formatPrice(l.unitPrice * l.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-cocoa">
        Livraison {method?.name} · {order.address.line1}, {order.address.postalCode} {order.address.city}
      </p>
    </article>
  );
}
