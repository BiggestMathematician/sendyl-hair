import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { A11yApplier } from "@/components/layout/a11y-applier";
import { CartDrawer } from "@/components/shop/cart-drawer";
import { JsonLd } from "@/components/seo/json-ld";
import { asset, site, siteUrl } from "@/lib/site";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} · Perruques premium & soins capillaires`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "fr_FR", siteName: site.name, images: [{ url: asset("/og.jpg"), width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  icons: { icon: asset("/icon.png"), apple: asset("/apple-icon.png") },
  manifest: asset("/manifest.webmanifest"),
};

export const viewport: Viewport = { themeColor: "#faf6f0", width: "device-width", initialScale: 1 };

// Applique les préférences d'accessibilité avant le premier affichage
const a11yBoot = `try{var p=JSON.parse(localStorage.getItem("sendyl-prefs")||"{}").state;if(p&&p.a11y){for(var k in p.a11y){document.documentElement.dataset["a11y"+k[0].toUpperCase()+k.slice(1)]=String(p.a11y[k])}}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: a11yBoot }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#contenu" className="sr-only z-50 bg-espresso px-4 py-3 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Aller au contenu
        </a>
        <p className="bg-sand px-4 py-1.5 text-center text-[0.7rem] text-cocoa">
          Démo<span className="max-sm:hidden"> · produits, prix et avis sont des contenus provisoires</span>
        </p>
        <div className="bg-espresso px-4 py-2.5 text-center text-[0.65rem] uppercase tracking-[0.12em] text-ivory sm:text-[0.7rem] sm:tracking-[0.18em]">
          Livraison offerte dès {site.freeShippingThreshold} € · Paiement sécurisé
        </div>
        <Header />
        <main id="contenu" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <A11yApplier />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            url: siteUrl,
            logo: `${siteUrl}/brand/wordmark.svg`,
            slogan: site.tagline,
          }}
        />
      </body>
    </html>
  );
}
