import { definePreview } from "@storybook/nextjs-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { fontVariables } from "../src/lib/fonts";
import { ProviderFr } from "../src/i18n/provider-fr";
import "../src/app/globals.css";

// Polices sur <html> : couvre les pages de docs et les contenus en portail (tiroirs, modales)
document.documentElement.classList.add(...fontVariables.split(" "));

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    (Story) => (
      <ProviderFr>
        <div className="bg-background p-6 font-sans text-foreground">
          <Story />
        </div>
      </ProviderFr>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    a11y: { test: "error" },
    backgrounds: { options: { ivory: { name: "Ivoire", value: "#faf6f0" }, espresso: { name: "Espresso", value: "#2b1e17" } } },
    initialGlobals: { backgrounds: { value: "ivory" } },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
});
