"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Loader2, Lock, ShieldCheck } from "lucide-react";
import Link from "@/i18n/link";
import { useI18n } from "@/i18n/context";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ProductVisual } from "@/components/brand/product-visual";
import { CountrySelect, countryOr } from "@/components/account/country-select";
import { OrderSummary } from "@/components/shop/order-summary";
import { PromoField, usePromo } from "@/components/shop/promo-field";
import { variantLabel } from "@/data/catalog";
import { methodsFor, zoneOf } from "@/data/shipping";
import { useCart } from "@/stores/cart";
import { useDb, useSession } from "@/stores/db";
import { useCatalog } from "@/hooks/use-catalog";
import { useMounted } from "@/hooks/use-mounted";
import { computeTotals, resolveLines } from "@/lib/pricing";
import type { Address } from "@/lib/types";
import { cn } from "@/lib/utils";

function Field({ name, label, autoComplete, required = true, type = "text", defaultValue, className }: {
  name: string; label: string; autoComplete?: string; required?: boolean; type?: string; defaultValue?: string; className?: string;
}) {
  const id = useId();
  const { t } = useI18n();
  return (
    <div className={cn("grid gap-2", className)}>
      <Label htmlFor={id}>{label}{!required && <span className="text-cocoa">{t.checkout.optional}</span>}</Label>
      <Input id={id} name={name} type={type} required={required} autoComplete={autoComplete} defaultValue={defaultValue} className="h-11" />
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`step-${n}`} className="border-b border-linen py-8">
      <h2 id={`step-${n}`} className="flex items-center gap-3 text-3xl">
        <span aria-hidden className="grid size-8 place-items-center rounded-full border border-espresso font-sans text-sm">{n}</span>
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function Checkout() {
  const router = useRouter();
  const mounted = useMounted();
  const { locale, t, href, price } = useI18n();
  const c = t.checkout;
  const { lines, clear } = useCart();
  const catalog = useCatalog();
  const items = resolveLines(lines, catalog);
  const promo = usePromo();
  const customer = useSession();
  const placeOrder = useDb((s) => s.placeOrder);
  const updateCustomer = useDb((s) => s.updateCustomer);
  const a = customer?.address;
  const [country, setCountry] = useState<string>();
  const [methodId, setMethodId] = useState<string>();
  const [state, setState] = useState<"idle" | "paying" | "declined">("idle");
  const selectedCountry = country ?? countryOr(a?.country);
  const methods = methodsFor(selectedCountry);
  const method = methods.find((m) => m.id === methodId) ?? methods[0];
  const totals = computeTotals(lines, catalog, { promo, country: selectedCountry, methodId: method.id });

  if (!mounted) return null;
  if (items.length === 0)
    return (
      <div className="py-24 text-center">
        <p className="font-serif text-3xl">{c.empty}</p>
        <Link href="/perruques/" className={cn(buttonVariants(), "mt-8")}>{c.discoverWigs}</Link>
      </div>
    );

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setState("paying");
    // Simulation d'un aller-retour Stripe Checkout
    await new Promise((r) => setTimeout(r, 1400));
    if (submitter?.value === "decline") return setState("declined");
    const address: Address = {
      firstName: f.firstName, lastName: f.lastName, line1: f.line1, line2: f.line2, postalCode: f.postalCode, city: f.city, country: f.country, phone: f.phone,
    };
    if (customer && f.save) updateCustomer({ address });
    const order = placeOrder(
      {
        email: f.email,
        lines: items.map(({ product, variant, quantity }) => ({
          productId: product.id, variantId: variant.id, name: product.name, variant: variantLabel(product, variant), unitPrice: variant.price, quantity,
        })),
        subtotal: totals.subtotal,
        discount: totals.bundleDiscount + totals.promoDiscount,
        shipping: totals.shipping,
        exportDeduction: totals.exportDeduction,
        vat: totals.vat,
        total: totals.total,
        promoCode: promo?.code,
        shippingMethod: method.id,
        locale,
        address,
      },
      catalog,
      { m: t.emails, locale },
    );
    clear();
    router.push(href(`/commande/confirmation/?n=${order.number}`));
  };

  return (
    <form onSubmit={submit} className="grid gap-12 lg:grid-cols-[1fr_26rem]">
      <div>
        <Step n={1} title={c.steps.contact}>
          {!customer && (
            <p className="mb-5 text-sm text-cocoa">
              {c.returning.before}<Link href="/compte/?retour=/commande/" className="underline underline-offset-4">{c.returning.link}</Link>{c.returning.after}
            </p>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="email" label={c.fields.email} type="email" autoComplete="email" defaultValue={customer?.email} className="sm:col-span-2" />
            <Field name="phone" label={c.fields.phone} type="tel" autoComplete="tel" required={false} defaultValue={a?.phone} className="sm:col-span-2" />
          </div>
        </Step>
        <Step n={2} title={c.steps.address}>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="firstName" label={c.fields.firstName} autoComplete="given-name" defaultValue={a?.firstName ?? customer?.firstName} />
            <Field name="lastName" label={c.fields.lastName} autoComplete="family-name" defaultValue={a?.lastName ?? customer?.lastName} />
            <Field name="line1" label={c.fields.line1} autoComplete="address-line1" defaultValue={a?.line1} className="sm:col-span-2" />
            <Field name="line2" label={c.fields.line2} autoComplete="address-line2" required={false} defaultValue={a?.line2} className="sm:col-span-2" />
            <Field name="postalCode" label={c.fields.postalCode} autoComplete="postal-code" defaultValue={a?.postalCode} />
            <Field name="city" label={c.fields.city} autoComplete="address-level2" defaultValue={a?.city} />
            <CountrySelect
              label={c.fields.country}
              value={selectedCountry}
              onChange={(e) => { setCountry(e.target.value); setMethodId(methodsFor(e.target.value)[0].id); }}
              className="sm:col-span-2"
            />
          </div>
          {customer && (
            <label className="mt-5 flex items-center gap-3 text-sm">
              <input type="checkbox" name="save" defaultChecked className="size-4.5 accent-espresso" /> {c.saveAddress}
            </label>
          )}
        </Step>
        <Step n={3} title={c.steps.shipping}>
          <fieldset>
            <legend className="sr-only">{c.chooseMethod}</legend>
            <div className="space-y-3">
              {methods.map((m) => {
                const cost = computeTotals(lines, catalog, { promo, country: selectedCountry, methodId: m.id }).shipping;
                return (
                  <label key={m.id} className={cn("flex cursor-pointer items-center gap-4 border p-4 transition-colors", method.id === m.id ? "border-espresso bg-card" : "border-linen")}>
                    <input type="radio" name="shipping" value={m.id} checked={method.id === m.id} onChange={() => setMethodId(m.id)} className="size-4.5 accent-espresso" />
                    <span className="flex-1">
                      <span className="block font-medium">{c.kinds[m.kind]} · {m.carrier}</span>
                      <span className="text-sm text-cocoa">{c.delay(...m.days)}</span>
                    </span>
                    <span className="tabular-nums">{cost === 0 ? c.free : price(cost)}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          {zoneOf(selectedCountry).vat === "export" && <p className="mt-5 bg-sand p-4 text-sm text-cocoa">{c.exportNotice}</p>}
        </Step>
        <Step n={4} title={c.steps.payment}>
          <div className="flex gap-4 bg-sand p-5 text-sm">
            <ShieldCheck className="size-6 shrink-0 text-gold-deep" aria-hidden strokeWidth={1.3} />
            <p>
              {c.payment.before}<strong className="font-medium">Stripe</strong>{c.payment.after}
              <span className="mt-2 block text-cocoa">{c.payment.demo}</span>
            </p>
          </div>
          <p className="mt-5 text-xs text-cocoa">
            {c.terms.before}<Link href="/cgv/" className="underline">{c.terms.terms}</Link>{c.terms.and}<Link href="/confidentialite/" className="underline">{c.terms.privacy}</Link>{c.terms.after}
          </p>
        </Step>
      </div>

      <aside aria-label={c.summary} className="h-fit space-y-6 bg-card p-6 ring-1 ring-linen lg:sticky lg:top-28">
        <h2 className="text-3xl">{c.summary}</h2>
        <ul className="space-y-4">
          {items.map(({ product, variant, quantity }) => (
            <li key={variant.id} className="flex items-center gap-4 text-sm">
              <span className="relative w-14">
                <ProductVisual visual={product.visuals[0]} />
                <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-espresso text-[0.65rem] text-ivory">{quantity}</span>
              </span>
              <span className="flex-1">
                {product.name}
                {variantLabel(product, variant) && <span className="block text-xs text-cocoa">{variantLabel(product, variant)}</span>}
              </span>
              <span className="tabular-nums">{price(variant.price * quantity)}</span>
            </li>
          ))}
        </ul>
        <PromoField />
        <OrderSummary totals={totals} country={selectedCountry} methodId={method.id} />
        <Button type="submit" size="lg" className="w-full" disabled={state === "paying"}>
          {state === "paying" ? <Loader2 className="animate-spin" aria-hidden /> : <Lock aria-hidden />}
          {state === "paying" ? c.paying : c.pay(price(totals.total))}
        </Button>
        <button type="submit" name="intent" value="decline" disabled={state === "paying"} className="w-full text-center text-xs text-cocoa underline underline-offset-4">
          {c.simulateDecline}
        </button>
        <p role="alert" className="text-sm text-destructive">
          {state === "declined" && c.declined}
        </p>
      </aside>
    </form>
  );
}
