"use client";

// Back-end simulé (localStorage) — remplacé en production par Payload CMS + Stripe + Resend
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { promoCodes as seedPromos, reviews as seedReviews, shippingMethods } from "@/data/catalog";
import { formatPrice } from "@/lib/site";
import type { Customer, Order, OrderStatus, Product, PromoCode, Review } from "@/lib/types";

export interface OutboxEmail {
  id: string;
  to: string;
  subject: string;
  body: string;
  sentAt: string;
}

type Override = Partial<Pick<Product, "price" | "compareAtPrice" | "stock" | "name" | "shortDescription">> & { hidden?: boolean };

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
  register: (data: { email: string; password: string; firstName: string; lastName: string; newsletter: boolean }) => Promise<Customer>;
  login: (email: string, password: string) => Promise<Customer>;
  logout: () => void;
  updateCustomer: (patch: Partial<Customer>) => void;
  requestReset: (email: string) => void;
  resetPassword: (token: string, password: string) => Promise<void>;
  placeOrder: (o: Omit<Order, "id" | "number" | "createdAt" | "status" | "paymentRef">) => Order;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  addReview: (r: Omit<Review, "id" | "date" | "status" | "verified">) => void;
  moderateReview: (id: string, status: Review["status"]) => void;
  upsertPromo: (p: PromoCode) => void;
  overrideProduct: (id: string, patch: Override) => void;
  addProduct: (p: Product) => void;
  subscribe: (email: string) => boolean;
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

const statusMail: Partial<Record<OrderStatus, (o: Order) => [string, string]>> = {
  "en-preparation": (o) => [`Commande ${o.number} en préparation`, "Votre commande est en cours de préparation dans notre atelier."],
  expediee: (o) => [`Commande ${o.number} expédiée`, `Votre colis est en route avec ${o.tracking?.carrier}. Suivi : ${o.tracking?.number}.`],
  livree: (o) => [`Commande ${o.number} livrée`, "Votre colis a été livré. Nous espérons que votre perruque vous plaît !"],
  remboursee: (o) => [`Remboursement de la commande ${o.number}`, `Un remboursement de ${formatPrice(o.total)} a été émis via Stripe.`],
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

      register: async ({ email, password, firstName, lastName, newsletter }) => {
        await wait();
        if (get().customers.some((c) => c.email === norm(email))) throw new Error("Un compte existe déjà avec cette adresse e-mail.");
        const customer = { id: uid(), email: norm(email), firstName, lastName, newsletter, createdAt: now(), passwordHash: await hash(password) };
        set((s) => ({
          customers: [...s.customers, customer],
          sessionId: customer.id,
          outbox: [mail(customer.email, "Bienvenue chez SENDYL Hair", `Bonjour ${firstName}, votre compte a bien été créé.`), ...s.outbox],
        }));
        return customer;
      },

      login: async (email, password) => {
        await wait();
        const c = get().customers.find((x) => x.email === norm(email));
        if (!c || c.passwordHash !== (await hash(password))) throw new Error("E-mail ou mot de passe incorrect.");
        set({ sessionId: c.id });
        return c;
      },

      logout: () => set({ sessionId: undefined }),

      updateCustomer: (patch) =>
        set((s) => ({ customers: s.customers.map((c) => (c.id === s.sessionId ? { ...c, ...patch } : c)) })),

      requestReset: (email) => {
        const c = get().customers.find((x) => x.email === norm(email));
        if (!c) return;
        const token = uid() + uid();
        set((s) => ({
          resetTokens: { ...s.resetTokens, [token]: c.id },
          outbox: [mail(c.email, "Réinitialisation de votre mot de passe", `Lien de réinitialisation : /compte/reinitialiser/?token=${token}`), ...s.outbox],
        }));
      },

      resetPassword: async (token, password) => {
        await wait();
        const id = get().resetTokens[token];
        if (!id) throw new Error("Ce lien n'est plus valide.");
        const passwordHash = await hash(password);
        set((s) => {
          const resetTokens = { ...s.resetTokens };
          delete resetTokens[token];
          return { resetTokens, customers: s.customers.map((c) => (c.id === id ? { ...c, passwordHash } : c)) };
        });
      },

      placeOrder: (data) => {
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
            const current = overrides[l.productId]?.stock;
            if (current !== undefined) overrides[l.productId] = { ...overrides[l.productId], stock: Math.max(0, current - l.quantity) };
          }
          return {
            orders: [order, ...s.orders],
            overrides,
            outbox: [
              mail(order.email, `Paiement confirmé — ${order.number}`, `Paiement de ${formatPrice(order.total)} reçu (réf. ${order.paymentRef}).`),
              mail(order.email, `Confirmation de commande ${order.number}`, `Merci pour votre commande de ${order.lines.length} article(s).`),
              ...s.outbox,
            ],
          };
        });
        return order;
      },

      setOrderStatus: (id, status) =>
        set((s) => {
          const orders = s.orders.map((o) => {
            if (o.id !== id) return o;
            const carrier = shippingMethods.find((m) => m.id === o.shippingMethod)?.carrier ?? "Colissimo";
            const tracking =
              status === "expediee" && !o.tracking
                ? { carrier, number: `6A${Math.floor(1e10 + Math.random() * 9e10)}`, events: [{ date: now(), label: "Colis pris en charge" }] }
                : status === "livree" && o.tracking
                  ? { ...o.tracking, events: [...o.tracking.events, { date: now(), label: "Colis livré" }] }
                  : o.tracking;
            return { ...o, status, tracking };
          });
          const order = orders.find((o) => o.id === id)!;
          const tpl = statusMail[status]?.(order);
          return { orders, outbox: tpl ? [mail(order.email, ...tpl), ...s.outbox] : s.outbox };
        }),

      addReview: (r) => set((s) => ({ reviews: [{ ...r, id: uid(), date: now(), status: "pending", verified: false }, ...s.reviews] })),

      moderateReview: (id, status) => set((s) => ({ reviews: s.reviews.map((r) => (r.id === id ? { ...r, status } : r)) })),

      upsertPromo: (p) =>
        set((s) => ({
          promos: s.promos.some((x) => x.code === p.code) ? s.promos.map((x) => (x.code === p.code ? p : x)) : [...s.promos, p],
        })),

      overrideProduct: (id, patch) => set((s) => ({ overrides: { ...s.overrides, [id]: { ...s.overrides[id], ...patch } } })),

      addProduct: (p) => set((s) => ({ customProducts: [...s.customProducts, p] })),

      subscribe: (email) => {
        if (get().newsletter.includes(norm(email))) return false;
        set((s) => ({
          newsletter: [...s.newsletter, norm(email)],
          outbox: [mail(norm(email), "Bienvenue dans le cercle SENDYL", "Votre code de bienvenue : BIENVENUE10"), ...s.outbox],
        }));
        return true;
      },
    }),
    { name: "sendyl-db", version: 1 },
  ),
);

export const useSession = () => useDb((s) => s.customers.find((c) => c.id === s.sessionId));

