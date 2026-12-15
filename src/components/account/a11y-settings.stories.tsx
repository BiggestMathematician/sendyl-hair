import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { A11ySettings } from "./a11y-settings";

const meta = { title: "Compte/Accessibilité RGAA", component: A11ySettings } satisfies Meta<typeof A11ySettings>;
export default meta;
export const Reglages: StoryObj<typeof meta> = {};
