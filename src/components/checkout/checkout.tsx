"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Loader2, Lock, ShieldCheck } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ProductVisual } from "@/components/brand/product-visual";
import { OrderSummary } from "@/components/shop/order-summary";
import { PromoField, usePromo } from "@/components/shop/promo-field";
import { useCartDetails } from "@/components/shop/cart-drawer";
import { shippingMethods } from "@/data/catalog";
import { useCart } from "@/stores/cart";
import { useDb, useSession } from "@/stores/db";
import { useMounted } from "@/hooks/use-mounted";
import { computeTotals } from "@/lib/pricing";
import { formatPrice } from "@/lib/site";
import type { Address } from "@/lib/types";
import { cn } from "@/lib/utils";

function Field({ name, label, autoComplete, required = true, type = "text", defaultValue, className }: {
  name: string; label: string; autoComplete?: string; required?: boolean; type?: string; defaultValue?: string; className?: string;
}) {
  const id = useId();
  return (
    <div className={cn("grid gap-2", className)}>
      <Label htmlFor={id}>{label}{!required && <span className="text-cocoa"> (facultatif)</span>}</Label>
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
  const { lines, clear } = useCart();
  const { items, catalog } = useCartDetails();
  const promo = usePromo();
  const customer = useSession();
  const placeOrder = useDb((s) => s.placeOrder);
  const updateCustomer = useDb((s) => s.updateCustomer);
  const [shipping, setShipping] = useState(shippingMethods[0].id);
  const [state, setState] = useState<"idle" | "paying" | "declined">("idle");
  const totals = computeTotals(lines, catalog, promo, shipping);

  if (!mounted) return null;
  if (items.length === 0)
    return (
      <div className="py-24 text-center">
        <p className="font-serif text-3xl">Votre panier est vide</p>
        <Link href="/perruques/" className={cn(buttonVariants(), "mt-8")}>Découvrir les perruques</Link>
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
    const order = placeOrder({
      email: f.email,
      lines: items.map((i) => ({ productId: i.product.id, name: i.product.name, unitPrice: i.product.price, quantity: i.quantity })),
      subtotal: totals.subtotal,
      discount: totals.bundleDiscount + totals.promoDiscount,
      shipping: totals.shipping,
      total: totals.total,
      promoCode: promo?.code,
      shippingMethod: shipping,
      address,
    });
    clear();
    router.push(`/commande/confirmation/?n=${order.number}`);
  };

  const a = customer?.address;

  return (
    <form onSubmit={submit} className="grid gap-12 lg:grid-cols-[1fr_26rem]">
      <div>
        <Step n={1} title="Coordonnées">
          {!customer && (
            <p className="mb-5 text-sm text-cocoa">
              Déjà cliente ? <Link href="/compte/?retour=/commande/" className="underline underline-offset-4">Connectez-vous</Link> pour un paiement plus rapide.
            </p>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="email" label="Adresse e-mail" type="email" autoComplete="email" defaultValue={customer?.email} className="sm:col-span-2" />
            <Field name="phone" label="Téléphone (suivi de livraison)" type="tel" autoComplete="tel" required={false} defaultValue={a?.phone} className="sm:col-span-2" />
          </div>
        </Step>
        <Step n={2} title="Adresse de livraison">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="firstName" label="Prénom" autoComplete="given-name" defaultValue={a?.firstName ?? customer?.firstName} />
            <Field name="lastName" label="Nom" autoComplete="family-name" defaultValue={a?.lastName ?? customer?.lastName} />
            <Field name="line1" label="Adresse" autoComplete="address-line1" defaultValue={a?.line1} className="sm:col-span-2" />
            <Field name="line2" label="Complément d'adresse" autoComplete="address-line2" required={false} defaultValue={a?.line2} className="sm:col-span-2" />
            <Field name="postalCode" label="Code postal" autoComplete="postal-code" defaultValue={a?.postalCode} />
            <Field name="city" label="Ville" autoComplete="address-level2" defaultValue={a?.city} />
            <Field name="country" label="Pays" autoComplete="country-name" defaultValue={a?.country ?? "France"} className="sm:col-span-2" />
          </div>
          {customer && (
            <label className="mt-5 flex items-center gap-3 text-sm">
              <input type="checkbox" name="save" defaultChecked className="size-4.5 accent-espresso" /> Enregistrer cette adresse dans mon compte
            </label>
          )}
        </Step>
        <Step n={3} title="Mode de livraison">
          <fieldset>
            <legend className="sr-only">Choisissez un mode de livraison</legend>
            <div className="space-y-3">
              {shippingMethods.map((m) => {
                const price = computeTotals(lines, catalog, promo, m.id).shipping;
                return (
                  <label key={m.id} className={cn("flex cursor-pointer items-center gap-4 border p-4 transition-colors", shipping === m.id ? "border-espresso bg-card" : "border-linen")}>
                    <input type="radio" name="shipping" value={m.id} checked={shipping === m.id} onChange={() => setShipping(m.id)} className="size-4.5 accent-espresso" />
                    <span className="flex-1">
                      <span className="block font-medium">{m.name} · {m.carrier}</span>
                      <span className="text-sm text-cocoa">{m.delay}</span>
                    </span>
                    <span className="tabular-nums">{price === 0 ? "Offerte" : formatPrice(price)}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </Step>
        <Step n={4} title="Paiement">
          <div className="flex gap-4 bg-sand p-5 text-sm">
            <ShieldCheck className="size-6 shrink-0 text-gold-deep" aria-hidden strokeWidth={1.3} />
            <p>
              Vous serez redirigée vers la page de paiement sécurisée <strong className="font-medium">Stripe</strong> (carte bancaire, Apple Pay, Google Pay).
              Aucune donnée bancaire ne transite par notre site.
              <span className="mt-2 block text-cocoa">Démo : le paiement est simulé, aucune carte n'est demandée.</span>
            </p>
          </div>
          <p className="mt-5 text-xs text-cocoa">
            En validant, vous acceptez nos <Link href="/cgv/" className="underline">conditions générales de vente</Link> et notre <Link href="/confidentialite/" className="underline">politique de confidentialité</Link>.
          </p>
        </Step>
      </div>

      <aside aria-label="Votre commande" className="h-fit space-y-6 bg-card p-6 ring-1 ring-linen lg:sticky lg:top-28">
        <h2 className="text-3xl">Votre commande</h2>
        <ul className="space-y-4">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex items-center gap-4 text-sm">
              <span className="relative w-14">
                <ProductVisual visual={product.visuals[0]} />
                <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-espresso text-[0.65rem] text-ivory">{quantity}</span>
              </span>
              <span className="flex-1">{product.name}</span>
              <span className="tabular-nums">{formatPrice(product.price * quantity)}</span>
            </li>
          ))}
        </ul>
        <PromoField />
        <OrderSummary totals={totals} />
        <Button type="submit" size="lg" className="w-full" disabled={state === "paying"}>
          {state === "paying" ? <Loader2 className="animate-spin" aria-hidden /> : <Lock aria-hidden />}
          {state === "paying" ? "Paiement en cours…" : `Payer ${formatPrice(totals.total)}`}
        </Button>
        <button type="submit" name="intent" value="decline" disabled={state === "paying"} className="w-full text-center text-xs text-cocoa underline underline-offset-4">
          Démo : simuler un paiement refusé
        </button>
        <p role="alert" className="text-sm text-destructive">
          {state === "declined" && "Paiement refusé par votre banque. Aucun montant n'a été débité, vous pouvez réessayer."}
        </p>
      </aside>
    </form>
  );
}
