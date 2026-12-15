import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import fr from "@/i18n/fr";
import { Hero } from "./hero";

const meta = { title: "Accueil/Hero", component: Hero, args: { t: fr.home }, parameters: { layout: "fullscreen" } } satisfies Meta<typeof Hero>;
export default meta;
export const SoieAnimee: StoryObj<typeof meta> = {};
