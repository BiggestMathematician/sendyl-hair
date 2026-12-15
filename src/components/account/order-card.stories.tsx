import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { OrderCard } from "./order-card";
import type { Order } from "@/lib/types";

const order: Order = {
  id: "o1", number: "SH-1001", email: "cliente@exemple.fr", createdAt: "2026-12-10T10:00:00Z", status: "expediee",
  lines: [{ productId: "p01", name: "Amara", unitPrice: 189, quantity: 1 }, { productId: "c01", name: "Brume démêlante soyeuse", unitPrice: 24, quantity: 1 }],
  subtotal: 213, discount: 0, shipping: 0, total: 213, shippingMethod: "home", paymentRef: "pi_demo",
  address: { firstName: "Awa", lastName: "D.", line1: "1 rue Exemple", postalCode: "75001", city: "Paris", country: "France" },
  tracking: { carrier: "Colissimo", number: "6A12345678901", events: [{ date: "2026-12-11T09:00:00Z", label: "Colis pris en charge" }] },
};

const meta = { title: "Compte/Commande", component: OrderCard, args: { order } } satisfies Meta<typeof OrderCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Expediee: Story = { decorators: [(S) => <div className="max-w-2xl"><S /></div>] };
export const Payee: Story = { args: { order: { ...order, status: "payee", tracking: undefined } } };
export const Remboursee: Story = { args: { order: { ...order, status: "remboursee" } } };
