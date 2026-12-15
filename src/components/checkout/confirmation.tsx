"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Brand } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { shippingMethods } from "@/data/catalog";
import { useDb } from "@/stores/db";
import { useMounted } from "@/hooks/use-mounted";
import { formatPrice } from "@/lib/site";

export function Confirmation() {
  const number = useSearchParams().get("n");
  const order = useDb((s) => s.orders.find((o) => o.number === number));
  if (!useMounted()) return null;
  if (!order) return <p className="text-center text-cocoa">Commande introuvable.</p>;
  const method = shippingMethods.find((m) => m.id === order.shippingMethod);

  return (
    <div className="mx-auto max-w-2xl text-center">
      <Brand shape="mark" decorative className="mx-auto w-24 text-mocha" />
      <p className="mt-8 flex items-center justify-center gap-2 text-sm text-[#3f5a33]">
        <CheckCircle2 className="size-4" aria-hidden /> Paiement confirmé
      </p>
      <h1 className="mt-3 text-5xl sm:text-6xl">Merci {order.address.firstName}</h1>
      <p className="mt-5 text-cocoa">
        Votre commande <strong className="font-medium text-espresso">{order.number}</strong> est confirmée. Un e-mail de confirmation a été envoyé à {order.email}.
      </p>
      <dl className="mt-10 grid gap-px overflow-hidden border border-linen bg-linen text-left text-sm sm:grid-cols-3">
        {[
          ["Total payé", formatPrice(order.total)],
          ["Livraison", `${method?.name} · ${method?.delay}`],
          ["Référence paiement", order.paymentRef],
        ].map(([k, v]) => (
          <div key={k} className="bg-ivory p-4">
            <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-cocoa">{k}</dt>
            <dd className="mt-1 [overflow-wrap:anywhere]">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/compte/commandes/" className={buttonVariants()}>Suivre ma commande</Link>
        <Link href="/perruques/" className={buttonVariants({ variant: "outline" })}>Continuer mes achats</Link>
      </div>
    </div>
  );
}
