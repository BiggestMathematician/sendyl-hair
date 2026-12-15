"use client";

import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import Link from "@/i18n/link";
import { useI18n } from "@/i18n/context";
import { Brand } from "@/components/brand/logo";
import { OrderLines } from "@/components/account/order-card";
import { buttonVariants } from "@/components/ui/button";
import { methodById } from "@/data/shipping";
import { useDb } from "@/stores/db";
import { useMounted } from "@/hooks/use-mounted";

export function Confirmation() {
  const { t, price } = useI18n();
  const c = t.checkout.confirmation;
  const number = useSearchParams().get("n");
  const order = useDb((s) => s.orders.find((o) => o.number === number));
  if (!useMounted()) return null;
  if (!order) return <p className="text-center text-cocoa">{c.notFound}</p>;
  const method = methodById(order.shippingMethod);

  return (
    <div className="mx-auto max-w-2xl text-center">
      <Brand shape="mark" decorative className="mx-auto w-24 text-mocha" />
      <p className="mt-8 flex items-center justify-center gap-2 text-sm text-[#3f5a33]">
        <CheckCircle2 className="size-4" aria-hidden /> {c.paid}
      </p>
      <h1 className="mt-3 text-5xl sm:text-6xl">{c.thanks(order.address.firstName)}</h1>
      <p className="mt-5 text-cocoa">
        {c.before}<strong className="font-medium text-espresso">{order.number}</strong>{c.after(order.email)}
      </p>
      <dl className="mt-10 grid gap-px overflow-hidden border border-linen bg-linen text-left text-sm sm:grid-cols-3">
        {[
          [c.total, price(order.total)],
          [c.shipping, method ? `${t.checkout.kinds[method.kind]} · ${method.carrier} · ${t.checkout.delay(...method.days)}` : ""],
          [c.paymentRef, order.paymentRef],
        ].map(([k, v]) => (
          <div key={k} className="bg-ivory p-4">
            <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-cocoa">{k}</dt>
            <dd className="mt-1 [overflow-wrap:anywhere]">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="text-left"><OrderLines order={order} /></div>
      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/compte/commandes/" className={buttonVariants()}>{c.track}</Link>
        <Link href="/perruques/" className={buttonVariants({ variant: "outline" })}>{c.continue}</Link>
      </div>
    </div>
  );
}
