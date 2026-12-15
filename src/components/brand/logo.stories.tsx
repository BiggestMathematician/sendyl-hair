import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Brand } from "./logo";

const meta = { title: "Marque/Logo", component: Brand, args: { className: "w-72 text-espresso", label: "SENDYL Hair" } } satisfies Meta<typeof Brand>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Wordmark: Story = {};
export const Illustration: Story = { args: { shape: "mark", className: "w-40 text-mocha" } };
export const Baseline: Story = { args: { shape: "tagline", className: "w-72 text-cocoa" } };
export const SurFondSombre: Story = {
  args: { shape: "mark", className: "w-40 text-gold" },
  decorators: [(S) => <div className="bg-espresso p-10"><S /></div>],
};
