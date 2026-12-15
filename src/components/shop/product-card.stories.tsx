import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { getProducts } from "@/data/catalog";
import { ProductCard } from "./product-card";

const products = getProducts("fr");

const meta = {
  title: "Boutique/Carte produit",
  component: ProductCard,
  args: { product: products[0], className: "w-72" },
} satisfies Meta<typeof ProductCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const BestSeller: Story = {};
export const Promotion: Story = { args: { product: products[2] } };
export const Nouveaute: Story = { args: { product: products[6] } };
export const Epuisee: Story = { args: { product: products[7] } };
export const Soin: Story = { args: { product: products[10] } };
