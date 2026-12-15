import { defineMain } from "@storybook/nextjs-vite/node";
import tailwindcss from "@tailwindcss/vite";

export default defineMain({
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook/nextjs-vite",
  staticDirs: ["../public"],
  env: (config) => ({ ...config, NEXT_PUBLIC_BASE_PATH: process.env.STORYBOOK_BASE_PATH ?? "" }),
  // Next compile Tailwind via Turbopack ; Storybook (Vite) a besoin de son propre plugin
  viteFinal: (config) => ({ ...config, plugins: [...(config.plugins ?? []), tailwindcss()] }),
});
