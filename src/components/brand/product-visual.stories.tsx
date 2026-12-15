import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProductVisual } from "./product-visual";

const meta = {
  title: "Marque/Visuel produit",
  component: ProductVisual,
  args: { visual: { src: "miel-a", alt: "Visuel provisoire", tone: "miel" }, className: "w-72" },
} satisfies Meta<typeof ProductVisual>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Miel: Story = {};
export const Noir: Story = { args: { visual: { src: "noir-b", alt: "Visuel provisoire", tone: "noir" }, index: 1 } };
export const Sable: Story = { args: { visual: { src: "sable-c", alt: "Visuel provisoire", tone: "sable" }, index: 2 } };
