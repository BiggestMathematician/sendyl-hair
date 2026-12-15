import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ShoppingBag } from "lucide-react";
import { Button } from "./button";

const meta = { title: "UI/Bouton", component: Button, args: { children: "Ajouter au panier" } } satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Principal: Story = {};
export const Contour: Story = { args: { variant: "outline" } };
export const Or: Story = { args: { variant: "gold" } };
export const Secondaire: Story = { args: { variant: "secondary" } };
export const AvecIcone: Story = { args: { children: <><ShoppingBag aria-hidden /> Commander</> } };
export const Desactive: Story = { args: { disabled: true } };
export const Clair: Story = {
  args: { variant: "light" },
  decorators: [(S) => <div className="bg-espresso p-10"><S /></div>],
};
