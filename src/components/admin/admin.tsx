"use client";

import { useState } from "react";
import { Eye, EyeOff, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/account/auth-forms";
import { Outbox } from "@/components/account/outbox";
import { statusLabels } from "@/components/account/order-card";
import { products as seed, collections, getProductById } from "@/data/catalog";
import { useDb } from "@/stores/db";
import { formatPrice } from "@/lib/site";
import type { OrderStatus, Product, PromoKind } from "@/lib/types";
import { cn } from "@/lib/utils";

const tabs = ["Tableau de bord", "Produits", "Commandes", "Clientes", "Avis", "Codes promo", "E-mails"] as const;
type Tab = (typeof tabs)[number];

const cell = "px-3 py-3 text-left align-middle";
const numInput = "h-9 w-24 border border-input bg-transparent px-2 text-sm tabular-nums";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card p-6 ring-1 ring-linen">
      <p className="text-[0.68rem] uppercase tracking-[0.14em] text-cocoa">{label}</p>
      <p className="mt-2 font-serif text-4xl tabular-nums">{value}</p>
    </div>
  );
}

function Dashboard() {
  const { orders, customers, newsletter } = useDb();
  const paid = orders.filter((o) => o.status !== "remboursee" && o.status !== "annulee");
  const revenue = paid.reduce((s, o) => s + o.total, 0);
  const sold = new Map<string, number>();
  paid.forEach((o) => o.lines.forEach((l) => sold.set(l.name, (sold.get(l.name) ?? 0) + l.quantity)));
  const top = [...sold].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const max = top[0]?.[1] ?? 1;
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Chiffre d'affaires" value={formatPrice(revenue)} />
        <Stat label="Commandes" value={String(paid.length)} />
        <Stat label="Panier moyen" value={formatPrice(paid.length ? revenue / paid.length : 0)} />
        <Stat label="Clientes · Newsletter" value={`${customers.length} · ${newsletter.length}`} />
      </div>
      <section className="bg-card p-6 ring-1 ring-linen">
        <h2 className="font-serif text-2xl">Meilleures ventes</h2>
        {top.length === 0 ? (
          <p className="mt-4 text-sm text-cocoa">Passez une commande test pour alimenter les statistiques.</p>
        ) : (
          <ul className="mt-5 space-y-3 text-sm">
            {top.map(([name, qty]) => (
              <li key={name} className="grid grid-cols-[10rem_1fr_3rem] items-center gap-3">
                <span>{name}</span>
                <span className="h-2 bg-linen"><span className="block h-2 bg-mocha" style={{ width: `${(qty / max) * 100}%` }} /></span>
                <span className="text-right tabular-nums">{qty}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Products() {
  const { overrides, overrideProduct, customProducts, addProduct } = useDb();
  const [adding, setAdding] = useState(false);
  const all = [...seed, ...customProducts].map((p) => ({ ...p, ...overrides[p.id] }));
  return (
    <div>
      <Button size="sm" onClick={() => setAdding((v) => !v)} aria-expanded={adding}>
        <Plus aria-hidden /> Ajouter un produit
      </Button>
      {adding && (
        <form
          className="mt-6 grid gap-4 bg-card p-6 ring-1 ring-linen sm:grid-cols-3"
          onSubmit={(e) => {
            e.preventDefault();
            const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
            const id = `x${Date.now().toString(36)}`;
            const tone = collections.find((c) => c.slug === f.collection)?.tone ?? "sable";
            const product: Product = {
              id, slug: id, name: f.name, category: f.collection === "soins" ? "soin" : "perruque", collection: f.collection,
              price: Number(f.price), shortDescription: f.short, description: f.short,
              visuals: ["a", "b"].map((v, i) => ({ src: `${tone}-${v}`, alt: `Visuel provisoire ${f.name}, vue ${i + 1}`, tone })),
              color: f.color || "—", colorHex: "#8a5f45", specs: [], care: [], stock: Number(f.stock), isNew: true, publishedAt: new Date().toISOString().slice(0, 10),
            };
            addProduct(product);
            setAdding(false);
          }}
        >
          <TextField label="Nom" name="name" required />
          <TextField label="Accroche" name="short" required placeholder="Lisse 22&quot; · Lace HD" />
          <div className="grid gap-2">
            <label htmlFor="new-collection" className="text-sm">Collection</label>
            <select id="new-collection" name="collection" className="h-11 border border-input bg-transparent px-3 text-sm">
              {collections.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              <option value="soins">Soins</option>
            </select>
          </div>
          <TextField label="Prix (€)" name="price" type="number" min={1} step="0.01" required />
          <TextField label="Stock" name="stock" type="number" min={0} required />
          <TextField label="Couleur" name="color" />
          <p className="text-xs text-cocoa sm:col-span-3">Photos et vidéos : téléversement via la médiathèque Payload en production.</p>
          <Button type="submit" className="w-fit">Créer le produit</Button>
        </form>
      )}
      <div className="mt-6 overflow-x-auto bg-card ring-1 ring-linen">
        <table className="w-full min-w-[44rem] text-sm">
          <caption className="sr-only">Produits du catalogue</caption>
          <thead className="border-b border-linen text-[0.68rem] uppercase tracking-[0.14em] text-cocoa">
            <tr><th className={cell}>Produit</th><th className={cell}>Prix</th><th className={cell}>Prix barré</th><th className={cell}>Stock</th><th className={cell}>Visible</th></tr>
          </thead>
          <tbody className="divide-y divide-linen">
            {all.map((p) => (
              <tr key={p.id} className={cn(p.hidden && "opacity-50")}>
                <th scope="row" className={cn(cell, "font-normal")}>
                  <span className="block font-medium">{p.name}</span>
                  <span className="text-xs text-cocoa">{p.shortDescription}</span>
                </th>
                <td className={cell}>
                  <input aria-label={`Prix de ${p.name}`} type="number" min={1} step="0.01" defaultValue={p.price} onBlur={(e) => overrideProduct(p.id, { price: Number(e.target.value) })} className={numInput} />
                </td>
                <td className={cell}>
                  <input aria-label={`Prix barré de ${p.name}`} type="number" min={0} step="0.01" defaultValue={p.compareAtPrice ?? ""} placeholder="—" onBlur={(e) => overrideProduct(p.id, { compareAtPrice: Number(e.target.value) || undefined })} className={numInput} />
                </td>
                <td className={cell}>
                  <input aria-label={`Stock de ${p.name}`} type="number" min={0} defaultValue={p.stock} onBlur={(e) => overrideProduct(p.id, { stock: Number(e.target.value) })} className={numInput} />
                </td>
                <td className={cell}>
                  <button type="button" onClick={() => overrideProduct(p.id, { hidden: !p.hidden })} aria-label={`${p.hidden ? "Afficher" : "Masquer"} ${p.name}`} className="grid size-9 place-items-center hover:bg-sand">
                    {p.hidden ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Orders() {
  const { orders, setOrderStatus } = useDb();
  if (!orders.length) return <p className="text-cocoa">Aucune commande. Passez une commande test depuis la boutique.</p>;
  return (
    <div className="overflow-x-auto bg-card ring-1 ring-linen">
      <table className="w-full min-w-[48rem] text-sm">
        <caption className="sr-only">Commandes</caption>
        <thead className="border-b border-linen text-[0.68rem] uppercase tracking-[0.14em] text-cocoa">
          <tr><th className={cell}>Commande</th><th className={cell}>Cliente</th><th className={cell}>Total</th><th className={cell}>Statut</th><th className={cell}>Suivi</th></tr>
        </thead>
        <tbody className="divide-y divide-linen">
          {orders.map((o) => (
            <tr key={o.id}>
              <th scope="row" className={cn(cell, "font-medium")}>
                {o.number}
                <span className="block text-xs font-normal text-cocoa">{new Date(o.createdAt).toLocaleDateString("fr-FR")}</span>
              </th>
              <td className={cell}>{o.address.firstName} {o.address.lastName}<span className="block text-xs text-cocoa">{o.email}</span></td>
              <td className={cn(cell, "tabular-nums")}>{formatPrice(o.total)}</td>
              <td className={cell}>
                <select aria-label={`Statut de ${o.number}`} value={o.status} onChange={(e) => setOrderStatus(o.id, e.target.value as OrderStatus)} className="h-9 border border-input bg-transparent px-2">
                  {Object.entries(statusLabels).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                </select>
              </td>
              <td className={cn(cell, "text-xs")}>{o.tracking ? `${o.tracking.carrier} ${o.tracking.number}` : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Customers() {
  const { customers, orders } = useDb();
  if (!customers.length) return <p className="text-cocoa">Aucune cliente inscrite pour le moment.</p>;
  return (
    <ul className="divide-y divide-linen bg-card ring-1 ring-linen">
      {customers.map((c) => (
        <li key={c.id} className="flex flex-wrap justify-between gap-2 p-4 text-sm">
          <span><strong className="font-medium">{c.firstName} {c.lastName}</strong> · {c.email}</span>
          <span className="text-cocoa">{orders.filter((o) => o.email === c.email).length} commande(s) · newsletter {c.newsletter ? "oui" : "non"}</span>
        </li>
      ))}
    </ul>
  );
}

function Reviews() {
  const { reviews, moderateReview } = useDb();
  return (
    <ul className="space-y-3">
      {reviews.map((r) => (
        <li key={r.id} className="flex flex-wrap items-start justify-between gap-4 bg-card p-5 text-sm ring-1 ring-linen">
          <div className="max-w-xl">
            <p className="font-medium">{r.title} · {r.rating}/5 · {getProductById(r.productId)?.name}</p>
            <p className="mt-1 text-cocoa">{r.body}</p>
            <p className="mt-1 text-xs text-cocoa">{r.author} · {r.status === "approved" ? "Publié" : r.status === "pending" ? "En attente" : "Refusé"}</p>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" disabled={r.status === "approved"} onClick={() => moderateReview(r.id, "approved")}>Publier</Button>
            <Button size="sm" variant="ghost" disabled={r.status === "rejected"} onClick={() => moderateReview(r.id, "rejected")}>Refuser</Button>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Promos() {
  const { promos, upsertPromo } = useDb();
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <ul className="divide-y divide-linen bg-card ring-1 ring-linen">
        {promos.map((p) => (
          <li key={p.code} className="flex items-center justify-between gap-4 p-4 text-sm">
            <span><strong className="font-medium">{p.code}</strong> · {p.description}</span>
            <Button size="sm" variant={p.active ? "outline" : "secondary"} onClick={() => upsertPromo({ ...p, active: !p.active })}>
              {p.active ? "Désactiver" : "Activer"}
            </Button>
          </li>
        ))}
      </ul>
      <form
        className="grid h-fit gap-4 bg-card p-6 ring-1 ring-linen"
        onSubmit={(e) => {
          e.preventDefault();
          const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
          const kind = f.kind as PromoKind;
          const value = Number(f.value || 0);
          upsertPromo({
            code: f.code.trim().toUpperCase(), kind, value, active: true, minSubtotal: Number(f.min) || undefined,
            description: kind === "percent" ? `−${value} %` : kind === "fixed" ? `−${value} €` : "Livraison offerte",
          });
          e.currentTarget.reset();
        }}
      >
        <h2 className="font-serif text-2xl">Nouveau code</h2>
        <TextField label="Code" name="code" required />
        <div className="grid gap-2">
          <label htmlFor="promo-kind" className="text-sm">Type de remise</label>
          <select id="promo-kind" name="kind" className="h-11 border border-input bg-transparent px-3 text-sm">
            <option value="percent">Pourcentage</option>
            <option value="fixed">Montant fixe</option>
            <option value="free-shipping">Livraison offerte</option>
          </select>
        </div>
        <TextField label="Valeur" name="value" type="number" min={0} />
        <TextField label="Montant minimum (€)" name="min" type="number" min={0} />
        <Button type="submit">Créer le code</Button>
      </form>
    </div>
  );
}

const panels: Record<Tab, () => React.ReactNode> = {
  "Tableau de bord": Dashboard,
  Produits: Products,
  Commandes: Orders,
  Clientes: Customers,
  Avis: Reviews,
  "Codes promo": Promos,
  "E-mails": () => <Outbox />,
};

export function Admin() {
  const [tab, setTab] = useState<Tab>("Tableau de bord");
  const Panel = panels[tab];
  return (
    <div>
      <div role="tablist" aria-label="Sections de l'administration" className="flex gap-1 overflow-x-auto border-b border-linen">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            id={`tab-${t}`}
            aria-selected={tab === t}
            aria-controls="admin-panel"
            onClick={() => setTab(t)}
            className={cn("-mb-px whitespace-nowrap border-b-2 px-4 py-3 text-[0.75rem] uppercase tracking-[0.14em]", tab === t ? "border-espresso" : "border-transparent text-cocoa")}
          >
            {t}
          </button>
        ))}
      </div>
      <div id="admin-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-8">
        <Panel />
      </div>
    </div>
  );
}
