import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { Price } from "./price";
import { Rating } from "./rating";
import { StockStatus } from "./stock-status";
import { Quantity } from "./quantity";
import { FreeShippingMeter } from "./free-shipping-meter";

const meta = { title: "Boutique/Primitives", component: Price, args: { price: 189 } } satisfies Meta<typeof Price>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Prix: Story = { args: { className: "font-serif text-3xl" } };
export const PrixPromo: Story = { args: { price: 169, compareAt: 199, className: "font-serif text-3xl" } };
export const Note: Story = { render: () => <Rating value={4.6} count={28} /> };
export const Stocks: Story = {
  render: () => (
    <div className="space-y-2">
      <StockStatus stock={14} />
      <StockStatus stock={3} />
      <StockStatus stock={0} />
    </div>
  ),
};
export const Quantite: Story = { render: () => <Quantity value={2} label="Amara" onChange={fn()} /> };
export const LivraisonOfferte: Story = {
  render: () => (
    <div className="max-w-sm space-y-6">
      <FreeShippingMeter gap={46} />
      <FreeShippingMeter gap={0} />
    </div>
  ),
};
