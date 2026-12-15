import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { OrderCard } from "./order-card";
import { getProducts, variantLabel } from "@/data/catalog";
import type { Order } from "@/lib/types";

const products = getProducts("fr");
const lines = [products.find((p) => p.category === "perruque")!, products.find((p) => p.category === "soin")!].map((p) => {
  const v = p.variants[0];
  return { productId: p.id, variantId: v.id, name: p.name, variant: variantLabel(p, v), unitPrice: v.price, quantity: 1 };
});
const total = lines.reduce((s, l) => s + l.unitPrice, 0);
const vat = Math.round((total / 6) * 100) / 100;

const order: Order = {
  id: "o1", number: "SH-1001", email: "cliente@exemple.fr", createdAt: "2026-12-10T10:00:00Z", status: "expediee", lines,
  subtotal: total, discount: 0, shipping: 0, exportDeduction: 0, vat, total,
  shippingMethod: "fr-home", locale: "fr", paymentRef: "pi_demo",
  address: { firstName: "Awa", lastName: "D.", line1: "1 rue Exemple", postalCode: "75001", city: "Paris", country: "FR" },
  tracking: { carrier: "Colissimo", number: "6A12345678901", events: [{ date: "2026-12-11T09:00:00Z", label: "Colis pris en charge" }] },
};

const meta = { title: "Compte/Commande", component: OrderCard, args: { order } } satisfies Meta<typeof OrderCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Expediee: Story = { decorators: [(S) => <div className="max-w-2xl"><S /></div>] };
export const Payee: Story = { args: { order: { ...order, status: "payee", tracking: undefined } } };
export const Remboursee: Story = { args: { order: { ...order, status: "remboursee" } } };
// Export hors UE : facturé hors TVA
const deduction = Math.round(((total + 24.9) / 6) * 100) / 100;
export const Export: Story = {
  args: { order: { ...order, status: "payee", tracking: undefined, shippingMethod: "world-home", shipping: 24.9, exportDeduction: deduction, vat: 0, total: total + 24.9 - deduction, address: { ...order.address, city: "New York", country: "US" } } },
};
