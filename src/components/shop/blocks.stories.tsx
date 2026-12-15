import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { bundles, getProductById, reviews } from "@/data/catalog";
import { BundleOffer } from "./bundle-offer";
import { ReviewCard } from "./review-card";
import { NewsletterForm } from "./newsletter-form";

const meta = {
  title: "Boutique/Blocs",
  component: BundleOffer,
  args: { bundle: bundles[0], products: bundles[0].productIds.map((id) => getProductById(id, "fr")!) },
} satisfies Meta<typeof BundleOffer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OffreGroupee: Story = { decorators: [(S) => <div className="max-w-sm"><S /></div>] };
export const Avis: Story = { render: () => <div className="max-w-sm"><ReviewCard review={reviews[0]} product="Amara" /></div> };
export const Newsletter: Story = { render: () => <NewsletterForm tone="light" /> };
