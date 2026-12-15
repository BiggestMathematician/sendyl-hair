"use client";

// Back-end simulé (localStorage) — remplacé en production par Payload CMS + Stripe + Resend
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { promoCodes as seedPromos, reviews as seedReviews } from "@/data/catalog";
import { methodById } from "@/data/shipping";
import { formatPrice, type Locale } from "@/i18n/config";
import type { ClientDictionary as Dictionary } from "@/i18n/fr/client";
import type { Customer, Order, OrderStatus, Product, PromoCode, Review, Variant } from "@/lib/types";

export interface OutboxEmail {
  id: string;
  to: string;
  subject: string;
  body: string;
  sentAt: string;
}

type VariantPatch = Partial<Pick<Variant, "price" | "compareAtPrice" | "stock">>;
export type Override = Partial<Pick<Product, "name" | "shortDescription">> & { hidden?: boolean; variants?: Record<string, VariantPatch> };

// Textes des e-mails dans la langue de la cliente
export interface Mailer {
  m: Dictionary["emails"];
  locale: Locale;
}

interface DbState {
  customers: (Customer & { passwordHash: string })[];
  sessionId?: string;
  orders: Order[];
  reviews: Review[];
  promos: PromoCode[];
  overrides: Record<string, Override>;
  customProducts: Product[];
  newsletter: string[];
  outbox: OutboxEmail[];
  resetTokens: Record<string, string>;
  register: (data: { email: string; password: string; firstName: string; lastName: string; newsletter: boolean }, mailer: Mailer) => Promise<Customer>;
  login: (email: string, password: string, mailer: Mailer) => Promise<Customer>;
  logout: () => void;
  updateCustomer: (patch: Partial<Customer>) => void;
  requestReset: (email: string, link: (token: string) => string, mailer: Mailer) => void;
  resetPassword: (token: string, password: string, mailer: Mailer) => Promise<void>;
  placeOrder: (o: Omit<Order, "id" | "number" | "createdAt" | "status" | "paymentRef">, catalog: Product[], mailer: Mailer) => Order;
  setOrderStatus: (id: string, status: OrderStatus, mailer: Mailer) => void;
  addReview: (r: Omit<Review, "id" | "date" | "status" | "verified">) => void;
  moderateReview: (id: string, status: Review["status"]) => void;
  upsertPromo: (p: PromoCode) => void;
  overrideProduct: (id: string, patch: Override) => void;
  overrideVariant: (productId: string, variantId: string, patch: VariantPatch) => void;
  addProduct: (p: Product) => void;
  subscribe: (email: string, mailer: Mailer) => boolean;
}

const uid = () => Math.random().toString(36).slice(2, 10);
const now = () => new Date().toISOString();
const norm = (e: string) => e.trim().toLowerCase();
const wait = (ms = 350) => new Promise((r) => setTimeout(r, ms));

async function hash(value: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

const mail = (to: string, subject: string, body: string): OutboxEmail => ({ id: uid(), to, subject, body, sentAt: now() });

const statusMail = ({ m, locale }: Mailer, o: Order): [string, string] | undefined => {
  switch (o.status) {
    case "en-preparation": return [m.preparing.subject(o.number), m.preparing.body];
    case "expediee": return [m.shipped.subject(o.number), m.shipped.body(o.tracking?.carrier ?? "", o.tracking?.number ?? "")];
    case "livree": return [m.delivered.subject(o.number), m.delivered.body];
    case "remboursee": return [m.refunded.subject(o.number), m.refunded.body(formatPrice(o.total, locale))];
  }
};

export const useDb = create<DbState>()(
  persist(
    (set, get) => ({
      customers: [],
      orders: [],
      reviews: seedReviews,
      promos: seedPromos,
      overrides: {},
      customProducts: [],
      newsletter: [],
      outbox: [],
      resetTokens: {},

      register: async ({ email, password, firstName, lastName, newsletter }, { m }) => {
        await wait();
        if (get().customers.some((c) => c.email === norm(email))) throw new Error(m.errors.exists);
        const customer = { id: uid(), email: norm(email), firstName, lastName, newsletter, createdAt: now(), passwordHash: await hash(password) };
        set((s) => ({
          customers: [...s.customers, customer],
          sessionId: customer.id,
          outbox: [mail(customer.email, m.welcome.subject, m.welcome.body(firstName)), ...s.outbox],
        }));
        return customer;
      },

      login: async (email, password, { m }) => {
        await wait();
        const c = get().customers.find((x) => x.email === norm(email));
        if (!c || c.passwordHash !== (await hash(password))) throw new Error(m.errors.credentials);
        set({ sessionId: c.id });
        return c;
      },

      logout: () => set({ sessionId: undefined }),

      updateCustomer: (patch) =>
        set((s) => ({ customers: s.customers.map((c) => (c.id === s.sessionId ? { ...c, ...patch } : c)) })),

      requestReset: (email, link, { m }) => {
        const c = get().customers.find((x) => x.email === norm(email));
        if (!c) return;
        const token = uid() + uid();
        set((s) => ({
          resetTokens: { ...s.resetTokens, [token]: c.id },
          outbox: [mail(c.email, m.reset.subject, m.reset.body(link(token))), ...s.outbox],
        }));
      },

      resetPassword: async (token, password, { m }) => {
        await wait();
        const id = get().resetTokens[token];
        if (!id) throw new Error(m.errors.expired);
        const passwordHash = await hash(password);
        set((s) => {
          const resetTokens = { ...s.resetTokens };
          delete resetTokens[token];
          return { resetTokens, customers: s.customers.map((c) => (c.id === id ? { ...c, passwordHash } : c)) };
        });
      },

      placeOrder: (data, catalog, { m, locale }) => {
        const count = get().orders.length + 1;
        const order: Order = {
          ...data,
          id: uid(),
          number: `SH-${String(1000 + count)}`,
          createdAt: now(),
          status: "payee",
          paymentRef: `pi_demo_${uid()}`,
        };
        set((s) => {
          const overrides = { ...s.overrides };
          for (const l of order.lines) {
            const stock = catalog.find((p) => p.id === l.productId)?.variants.find((v) => v.id === l.variantId)?.stock ?? 0;
            const o = overrides[l.productId] ?? {};
            overrides[l.productId] = { ...o, variants: { ...o.variants, [l.variantId]: { ...o.variants?.[l.variantId], stock: Math.max(0, stock - l.quantity) } } };
          }
          return {
            orders: [order, ...s.orders],
            overrides,
            outbox: [
              mail(order.email, m.paid.subject(order.number), m.paid.body(formatPrice(order.total, locale), order.paymentRef)),
              mail(order.email, m.confirmed.subject(order.number), m.confirmed.body(order.lines.reduce((n, l) => n + l.quantity, 0))),
              ...s.outbox,
            ],
          };
        });
        return order;
      },

      setOrderStatus: (id, status, mailer) =>
        set((s) => {
          const orders = s.orders.map((o) => {
            if (o.id !== id) return o;
            const carrier = methodById(o.shippingMethod)?.carrier ?? "Colissimo";
            const tracking =
              status === "expediee" && !o.tracking
                ? { carrier, number: `6A${Math.floor(1e10 + Math.random() * 9e10)}`, events: [{ date: now(), label: mailer.m.tracking.pickedUp }] }
                : status === "livree" && o.tracking
                  ? { ...o.tracking, events: [...o.tracking.events, { date: now(), label: mailer.m.tracking.delivered }] }
                  : o.tracking;
            return { ...o, status, tracking };
          });
          const order = orders.find((o) => o.id === id)!;
          const tpl = statusMail(mailer, order);
          return { orders, outbox: tpl ? [mail(order.email, ...tpl), ...s.outbox] : s.outbox };
        }),

      addReview: (r) => set((s) => ({ reviews: [{ ...r, id: uid(), date: now(), status: "pending", verified: false }, ...s.reviews] })),

      moderateReview: (id, status) => set((s) => ({ reviews: s.reviews.map((r) => (r.id === id ? { ...r, status } : r)) })),

      upsertPromo: (p) =>
        set((s) => ({
          promos: s.promos.some((x) => x.code === p.code) ? s.promos.map((x) => (x.code === p.code ? p : x)) : [...s.promos, p],
        })),

      overrideProduct: (id, patch) => set((s) => ({ overrides: { ...s.overrides, [id]: { ...s.overrides[id], ...patch } } })),

      overrideVariant: (productId, variantId, patch) =>
        set((s) => {
          const o = s.overrides[productId] ?? {};
          return { overrides: { ...s.overrides, [productId]: { ...o, variants: { ...o.variants, [variantId]: { ...o.variants?.[variantId], ...patch } } } } };
        }),

      addProduct: (p) => set((s) => ({ customProducts: [...s.customProducts, p] })),

      subscribe: (email, { m }) => {
        if (get().newsletter.includes(norm(email))) return false;
        set((s) => ({
          newsletter: [...s.newsletter, norm(email)],
          outbox: [mail(norm(email), m.newsletter.subject, m.newsletter.body), ...s.outbox],
        }));
        return true;
      },
    }),
    {
      name: "sendyl-db",
      version: 2,
      // Les données de démo d'avant les variantes repartent de zéro
      migrate: () => ({}),
    },
  ),
);

export const useSession = () => useDb((s) => s.customers.find((c) => c.id === s.sessionId));

