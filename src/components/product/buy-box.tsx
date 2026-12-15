"use client";

import { useState } from "react";
import { Lock, RotateCcw, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Price } from "@/components/shop/price";
import { Rating } from "@/components/shop/rating";
import { StockStatus } from "@/components/shop/stock-status";
import { Quantity } from "@/components/shop/quantity";
import { labels } from "@/data/catalog";
import { formatPrice } from "@/lib/site";
import { useCart } from "@/stores/cart";
import type { Product } from "@/lib/types";

export function BuyBox({ product, rating }: { product: Product; rating?: { value: number; count: number } }) {
  const add = useCart((s) => s.add);
  const [qty, setQty] = useState(1);
  const soldOut = product.stock <= 0;

  const facts = [
    product.lengthInches && ["Longueur", `${product.lengthInches}" (${Math.round(product.lengthInches * 2.54)} cm)`],
    product.texture && ["Texture", labels.texture[product.texture]],
    product.wigType && ["Type", labels.wigType[product.wigType]],
    product.laceType && ["Lace", labels.laceType[product.laceType]],
    product.density && ["Densité", product.density],
    product.volume && ["Contenance", product.volume],
  ].filter(Boolean) as [string, string][];

  return (
    <div className="lg:sticky lg:top-28">
      <p className="eyebrow">{product.category === "perruque" ? "Perruque" : "Soin"} · {product.shortDescription.split("·")[0]}</p>
      <h1 className="mt-3 text-5xl sm:text-6xl">{product.name}</h1>
      {rating && <Rating value={rating.value} count={rating.count} className="mt-3" />}
      <Price price={product.price} compareAt={product.compareAtPrice} className="mt-5 font-serif text-3xl" />
      <p className="mt-5 text-cocoa">{product.description}</p>

      {product.category === "perruque" && (
        <p className="mt-6 flex items-center gap-3 text-sm">
          <span aria-hidden className="size-6 rounded-full ring-1 ring-linen ring-offset-2 ring-offset-ivory" style={{ background: product.colorHex }} />
          Couleur : <strong className="font-medium">{product.color}</strong>
        </p>
      )}

      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-linen bg-linen text-sm sm:grid-cols-3">
        {facts.map(([k, v]) => (
          <div key={k} className="bg-ivory p-3">
            <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-cocoa">{k}</dt>
            <dd className="mt-1">{v}</dd>
          </div>
        ))}
      </dl>

      <StockStatus stock={product.stock} className="mt-6" />

      <div className="mt-4 flex gap-3 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-30 max-lg:border-t max-lg:border-linen max-lg:bg-ivory/95 max-lg:p-3 max-lg:backdrop-blur">
        <span className="max-sm:hidden">
          <Quantity value={qty} max={Math.max(1, product.stock)} label={product.name} onChange={(v) => setQty(Math.max(1, v))} />
        </span>
        <Button size="lg" className="h-12 flex-1" disabled={soldOut} onClick={() => add(product.id, qty)}>
          {soldOut ? "Bientôt de retour" : `Ajouter au panier · ${formatPrice(product.price * qty)}`}
        </Button>
      </div>

      <ul className="mt-6 space-y-2 text-sm text-cocoa">
        <li className="flex items-center gap-2"><Truck className="size-4" aria-hidden strokeWidth={1.4} /> Livraison offerte dès 120 €, expédition suivie</li>
        <li className="flex items-center gap-2"><RotateCcw className="size-4" aria-hidden strokeWidth={1.4} /> Retours sous 14 jours (produit non porté)</li>
        <li className="flex items-center gap-2"><Lock className="size-4" aria-hidden strokeWidth={1.4} /> Paiement sécurisé Stripe, Apple Pay, Google Pay</li>
      </ul>

      <h2 className="sr-only">Informations produit</h2>
      <Accordion className="mt-8 border-t border-linen">
        <AccordionItem value="specs">
          <AccordionTrigger className="py-5 text-[0.78rem] uppercase tracking-[0.14em]">Caractéristiques techniques</AccordionTrigger>
          <AccordionContent>
            <dl className="divide-y divide-linen text-sm">
              {product.specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-cocoa">{s.label}</dt>
                  <dd className="text-right">{s.value}</dd>
                </div>
              ))}
            </dl>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="care">
          <AccordionTrigger className="py-5 text-[0.78rem] uppercase tracking-[0.14em]">Conseils d’entretien</AccordionTrigger>
          <AccordionContent>
            <ul className="list-disc space-y-2 pl-5 text-sm text-cocoa">
              {product.care.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="shipping">
          <AccordionTrigger className="py-5 text-[0.78rem] uppercase tracking-[0.14em]">Livraison & retours</AccordionTrigger>
          <AccordionContent className="space-y-2 text-sm text-cocoa">
            <p>Point relais 3 à 5 jours, domicile 2 à 3 jours, express 24 h. Expédition sous 24 h ouvrées.</p>
            <p>Retours acceptés sous 14 jours pour les perruques non portées, dans leur emballage d’origine avec le filet de protection.</p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
