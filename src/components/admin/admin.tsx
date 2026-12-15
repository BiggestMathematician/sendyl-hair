"use client";

import { Fragment, useState } from "react";
import { ChevronDown, Eye, EyeOff, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/account/auth-forms";
import { Outbox } from "@/components/account/outbox";
import { finalize, getProductById, getProducts, variantLabel, visualsFor } from "@/data/catalog";
import { zoneOf } from "@/data/shipping";
import { useI18n } from "@/i18n/context";
import { useDb } from "@/stores/db";
import type { Category, OrderStatus, PromoCode, PromoKind } from "@/lib/types";
import { cn } from "@/lib/utils";

const tabs = ["dashboard", "products", "orders", "customers", "reviews", "promos", "emails"] as const;
type Tab = (typeof tabs)[number];

const cell = "px-3 py-3 text-left align-middle";
const numInput = "h-9 w-24 border border-input bg-transparent px-2 text-sm tabular-nums";
const textInput = "h-9 w-full min-w-40 border border-input bg-transparent px-2 text-sm";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card p-6 ring-1 ring-linen">
      <p className="text-[0.68rem] uppercase tracking-[0.14em] text-cocoa">{label}</p>
      <p className="mt-2 font-serif text-4xl tabular-nums">{value}</p>
    </div>
  );
}

function Dashboard() {
  const { t, price } = useI18n();
  const a = t.admin.dashboard;
  const { orders, customers, newsletter } = useDb();
  const paid = orders.filter((o) => o.status !== "remboursee" && o.status !== "annulee");
  const revenue = paid.reduce((s, o) => s + o.total, 0);
  const sold = new Map<string, number>();
  paid.forEach((o) => o.lines.forEach((l) => sold.set(l.name, (sold.get(l.name) ?? 0) + l.quantity)));
  const top = [...sold].sort((x, y) => y[1] - x[1]).slice(0, 5);
  const max = top[0]?.[1] ?? 1;
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label={a.revenue} value={price(revenue)} />
        <Stat label={a.orders} value={String(paid.length)} />
        <Stat label={a.average} value={price(paid.length ? revenue / paid.length : 0)} />
        <Stat label={a.audience} value={`${customers.length} · ${newsletter.length}`} />
      </div>
      <section className="bg-card p-6 ring-1 ring-linen">
        <h2 className="font-serif text-2xl">{a.bestSellers}</h2>
        {top.length === 0 ? (
          <p className="mt-4 text-sm text-cocoa">{a.empty}</p>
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
  const { locale, t, price } = useI18n();
  const a = t.admin.products;
  const { overrides, overrideProduct, overrideVariant, customProducts, addProduct } = useDb();
  const [adding, setAdding] = useState(false);
  const [expanded, setExpanded] = useState<string>();
  // Catalogue complet, produits masqués inclus, avec les modifications appliquées
  const all = [...getProducts(locale), ...customProducts].map((p) => {
    const { variants, hidden, ...patch } = overrides[p.id] ?? {};
    return { ...finalize({ ...p, ...patch, variants: p.variants.map((v) => ({ ...v, ...variants?.[v.id] })) }, locale), hidden };
  });
  return (
    <div>
      <Button size="sm" onClick={() => setAdding((v) => !v)} aria-expanded={adding}>
        <Plus aria-hidden /> {a.add}
      </Button>
      {adding && (
        <form
          className="mt-6 grid gap-4 bg-card p-6 ring-1 ring-linen sm:grid-cols-2 lg:grid-cols-4"
          onSubmit={(e) => {
            e.preventDefault();
            const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
            const id = `x${Date.now().toString(36)}`;
            const category = f.category as Category;
            const amount = Number(f.price);
            const stock = Number(f.stock);
            const tone = category === "soin" ? "sable" : "mocha";
            addProduct(finalize({
              id, slug: id, name: f.name, category, collection: category === "soin" ? "soins" : "", price: amount, shortDescription: "", description: "",
              visuals: visualsFor({ name: f.name }, tone, 2, locale), color: "—", colorHex: "#8a5f45", specs: [], care: [], stock, isNew: true,
              publishedAt: new Date().toISOString().slice(0, 10), colors: [], lengths: [], variants: [{ id: `${id}-std`, sku: `SH-${id.toUpperCase()}`, price: amount, stock }],
            }, locale));
            setAdding(false);
          }}
        >
          <TextField label={a.name} name="name" required />
          <TextField label={a.price} name="price" type="number" min={1} step="0.01" required />
          <TextField label={a.stock} name="stock" type="number" min={0} required />
          <div className="grid gap-2">
            <label htmlFor="new-category" className="text-sm">{a.category}</label>
            <select id="new-category" name="category" className="h-11 border border-input bg-transparent px-3 text-sm">
              {(["perruque", "soin"] as const).map((c) => <option key={c} value={c}>{a.categories[c]}</option>)}
            </select>
          </div>
          <p className="text-xs text-cocoa sm:col-span-2 lg:col-span-4">{a.media}</p>
          <Button type="submit" className="w-fit">{a.create}</Button>
        </form>
      )}
      <div className="mt-6 overflow-x-auto bg-card ring-1 ring-linen">
        <table className="w-full min-w-[52rem] text-sm">
          <caption className="sr-only">{a.caption}</caption>
          <thead className="border-b border-linen text-[0.68rem] uppercase tracking-[0.14em] text-cocoa">
            <tr><th className={cell}>{a.product}</th><th className={cell}>{a.priceCol}</th><th className={cell}>{a.stock}</th><th className={cell}>{a.variants}</th><th className={cell}>{a.visible}</th></tr>
          </thead>
          <tbody className="divide-y divide-linen">
            {all.map((p) => (
              <Fragment key={p.id}>
                <tr className={cn(p.hidden && "opacity-50")}>
                  <th scope="row" className={cn(cell, "space-y-1.5 font-normal")}>
                    <input aria-label={a.nameOf(p.name)} defaultValue={p.name} onBlur={(e) => e.target.value !== p.name && overrideProduct(p.id, { name: e.target.value })} className={cn(textInput, "font-medium")} />
                    <input aria-label={a.shortOf(p.name)} defaultValue={p.shortDescription} onBlur={(e) => e.target.value !== p.shortDescription && overrideProduct(p.id, { shortDescription: e.target.value })} className={cn(textInput, "text-xs text-cocoa")} />
                  </th>
                  <td className={cn(cell, "tabular-nums")}>{p.variants.length > 1 ? a.from(price(p.price)) : price(p.price)}</td>
                  <td className={cn(cell, "tabular-nums")}>{p.stock}</td>
                  <td className={cell}>
                    <button
                      type="button"
                      aria-expanded={expanded === p.id}
                      aria-controls={`variants-${p.id}`}
                      onClick={() => setExpanded(expanded === p.id ? undefined : p.id)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap px-2 py-1.5 hover:bg-sand"
                    >
                      {a.toggleVariants(p.variants.length)}
                      <ChevronDown aria-hidden className={cn("size-3.5 transition", expanded === p.id && "rotate-180")} />
                    </button>
                  </td>
                  <td className={cell}>
                    <button type="button" onClick={() => overrideProduct(p.id, { hidden: !p.hidden })} aria-label={p.hidden ? a.show(p.name) : a.hide(p.name)} className="grid size-9 place-items-center hover:bg-sand">
                      {p.hidden ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
                    </button>
                  </td>
                </tr>
                {expanded === p.id && (
                  <tr id={`variants-${p.id}`}>
                    <td colSpan={5} className="bg-ivory px-3 py-4">
                      <table className="w-full text-sm">
                        <caption className="sr-only">{a.variantsOf(p.name)}</caption>
                        <thead className="text-[0.65rem] uppercase tracking-[0.14em] text-cocoa">
                          <tr><th className={cell}>{a.sku}</th><th className={cell}>{a.color}</th><th className={cell}>{a.length}</th><th className={cell}>{a.priceCol}</th><th className={cell}>{a.compareAt}</th><th className={cell}>{a.stock}</th></tr>
                        </thead>
                        <tbody className="divide-y divide-linen">
                          {p.variants.map((v) => {
                            const label = [p.name, variantLabel(p, v)].filter(Boolean).join(" · ");
                            return (
                              <tr key={v.id}>
                                <th scope="row" className={cn(cell, "font-mono text-xs font-normal")}>{v.sku}</th>
                                <td className={cell}>{p.colors.find((c) => c.tone === v.color)?.name ?? "—"}</td>
                                <td className={cn(cell, "tabular-nums")}>{v.lengthInches ? `${v.lengthInches}"` : "—"}</td>
                                <td className={cell}>
                                  <input aria-label={a.priceOf(label)} type="number" min={1} step="0.01" defaultValue={v.price} onBlur={(e) => overrideVariant(p.id, v.id, { price: Number(e.target.value) })} className={numInput} />
                                </td>
                                <td className={cell}>
                                  <input aria-label={a.compareAtOf(label)} type="number" min={0} step="0.01" defaultValue={v.compareAtPrice ?? ""} placeholder="—" onBlur={(e) => overrideVariant(p.id, v.id, { compareAtPrice: Number(e.target.value) || undefined })} className={numInput} />
                                </td>
                                <td className={cell}>
                                  <input aria-label={a.stockOf(label)} type="number" min={0} defaultValue={v.stock} onBlur={(e) => overrideVariant(p.id, v.id, { stock: Number(e.target.value) })} className={numInput} />
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Orders() {
  const { locale, t, price, date } = useI18n();
  const a = t.admin.orders;
  const { orders, setOrderStatus } = useDb();
  if (!orders.length) return <p className="text-cocoa">{a.empty}</p>;
  const region = new Intl.DisplayNames([locale], { type: "region" });
  return (
    <div className="overflow-x-auto bg-card ring-1 ring-linen">
      <table className="w-full min-w-[64rem] text-sm">
        <caption className="sr-only">{a.caption}</caption>
        <thead className="border-b border-linen text-[0.68rem] uppercase tracking-[0.14em] text-cocoa">
          <tr>
            <th className={cell}>{a.order}</th><th className={cell}>{a.customer}</th><th className={cell}>{a.items}</th><th className={cell}>{a.destination}</th>
            <th className={cell}>{a.total}</th><th className={cell}>{a.status}</th><th className={cell}>{a.tracking}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-linen">
          {orders.map((o) => (
            <tr key={o.id}>
              <th scope="row" className={cn(cell, "font-medium")}>
                {o.number}
                <span className="block text-xs font-normal text-cocoa">{date(o.createdAt, { dateStyle: "short" })}</span>
              </th>
              <td className={cell}>{o.address.firstName} {o.address.lastName}<span className="block text-xs text-cocoa">{o.email}</span></td>
              <td className={cn(cell, "text-xs")}>
                <ul className="space-y-1">
                  {o.lines.map((l) => <li key={l.variantId}>{l.quantity} × {l.name}{l.variant && <span className="text-cocoa"> · {l.variant}</span>}</li>)}
                </ul>
              </td>
              <td className={cell}>{region.of(o.address.country)}<span className="block text-xs text-cocoa">{a.zones[zoneOf(o.address.country).id]}</span></td>
              <td className={cn(cell, "tabular-nums")}>
                {price(o.total)}
                <span className="block text-xs text-cocoa">{o.exportDeduction > 0 ? a.export(price(o.exportDeduction)) : a.vat(price(o.vat))}</span>
              </td>
              <td className={cell}>
                <select aria-label={a.statusOf(o.number)} value={o.status} onChange={(e) => setOrderStatus(o.id, e.target.value as OrderStatus, { m: t.emails, locale })} className="h-9 border border-input bg-transparent px-2">
                  {(Object.keys(a.statuses) as OrderStatus[]).map((k) => <option key={k} value={k}>{a.statuses[k]}</option>)}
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
  const { t } = useI18n();
  const { customers, orders } = useDb();
  if (!customers.length) return <p className="text-cocoa">{t.admin.customers.empty}</p>;
  return (
    <ul className="divide-y divide-linen bg-card ring-1 ring-linen">
      {customers.map((c) => (
        <li key={c.id} className="flex flex-wrap justify-between gap-2 p-4 text-sm">
          <span><strong className="font-medium">{c.firstName} {c.lastName}</strong> · {c.email}</span>
          <span className="text-cocoa">{t.admin.customers.summary(orders.filter((o) => o.email === c.email).length, c.newsletter)}</span>
        </li>
      ))}
    </ul>
  );
}

function Reviews() {
  const { locale, t } = useI18n();
  const a = t.admin.reviews;
  const pr = t.product.reviews;
  const { reviews, moderateReview } = useDb();
  return (
    <ul className="space-y-3">
      {reviews.map((r) => (
        <li key={r.id} className="flex flex-wrap items-start justify-between gap-4 bg-card p-5 text-sm ring-1 ring-linen">
          <div className="max-w-xl">
            <p className="font-medium">{r.placeholder ? pr.placeholderTitle : r.title} · {r.rating}/5 · {getProductById(r.productId, locale)?.name}</p>
            <p className="mt-1 text-cocoa">{r.placeholder ? pr.placeholderBody : r.body}</p>
            <p className="mt-1 text-xs text-cocoa">{r.placeholder ? pr.placeholderAuthor(r.author) : r.author} · {a.statuses[r.status]}</p>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" disabled={r.status === "approved"} onClick={() => moderateReview(r.id, "approved")}>{a.publish}</Button>
            <Button size="sm" variant="ghost" disabled={r.status === "rejected"} onClick={() => moderateReview(r.id, "rejected")}>{a.reject}</Button>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Promos() {
  const { t, price } = useI18n();
  const a = t.admin.promos;
  const { promos, upsertPromo } = useDb();
  // Description affichée dans la langue de l'interface, déduite du type et de la valeur
  const describe = ({ kind, value, minSubtotal }: Pick<PromoCode, "kind" | "value" | "minSubtotal">) =>
    [kind === "percent" ? a.percent(value) : kind === "fixed" ? a.fixed(price(value)) : a.kinds[kind], minSubtotal && a.minimum(price(minSubtotal))].filter(Boolean).join(" · ");
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <ul className="divide-y divide-linen bg-card ring-1 ring-linen">
        {promos.map((p) => (
          <li key={p.code} className="flex items-center justify-between gap-4 p-4 text-sm">
            <span><strong className="font-medium">{p.code}</strong> · {describe(p)}</span>
            <Button size="sm" variant={p.active ? "outline" : "secondary"} onClick={() => upsertPromo({ ...p, active: !p.active })}>
              {p.active ? a.deactivate : a.activate}
            </Button>
          </li>
        ))}
      </ul>
      <form
        className="grid h-fit gap-4 bg-card p-6 ring-1 ring-linen"
        onSubmit={(e) => {
          e.preventDefault();
          const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
          const promo = { kind: f.kind as PromoKind, value: Number(f.value || 0), minSubtotal: Number(f.min) || undefined };
          upsertPromo({ ...promo, code: f.code.trim().toUpperCase(), active: true, description: describe(promo) });
          e.currentTarget.reset();
        }}
      >
        <h2 className="font-serif text-2xl">{a.newCode}</h2>
        <TextField label={a.code} name="code" required />
        <div className="grid gap-2">
          <label htmlFor="promo-kind" className="text-sm">{a.kind}</label>
          <select id="promo-kind" name="kind" className="h-11 border border-input bg-transparent px-3 text-sm">
            {(Object.keys(a.kinds) as PromoKind[]).map((k) => <option key={k} value={k}>{a.kinds[k]}</option>)}
          </select>
        </div>
        <TextField label={a.value} name="value" type="number" min={0} />
        <TextField label={a.min} name="min" type="number" min={0} />
        <Button type="submit">{a.create}</Button>
      </form>
    </div>
  );
}

const panels: Record<Tab, () => React.ReactNode> = {
  dashboard: Dashboard,
  products: Products,
  orders: Orders,
  customers: Customers,
  reviews: Reviews,
  promos: Promos,
  emails: () => <Outbox />,
};

export function Admin() {
  const { t } = useI18n();
  const [tab, setTab] = useState<Tab>("dashboard");
  const Panel = panels[tab];
  return (
    <div>
      <div role="tablist" aria-label={t.admin.tabsLabel} className="flex gap-1 overflow-x-auto border-b border-linen">
        {tabs.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            id={`tab-${k}`}
            aria-selected={tab === k}
            aria-controls="admin-panel"
            onClick={() => setTab(k)}
            className={cn("-mb-px whitespace-nowrap border-b-2 px-4 py-3 text-[0.75rem] uppercase tracking-[0.14em]", tab === k ? "border-espresso" : "border-transparent text-cocoa")}
          >
            {t.admin.tabs[k]}
          </button>
        ))}
      </div>
      <div id="admin-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-8">
        <Panel />
      </div>
    </div>
  );
}
