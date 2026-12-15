import type { Metadata } from "next";
import { Brand } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { basePath } from "@/lib/site";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = { title: "404 · SENDYL Hair", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="fr" className={fontVariables}>
      <body className="grid min-h-dvh place-items-center bg-background text-foreground">
        <main className="container-luxe flex flex-col items-center py-28 text-center">
          <Brand shape="mark" decorative className="w-28 text-mocha" />
          <p className="eyebrow mt-8">Erreur 404 · Error 404</p>
          <h1 className="mt-4 text-5xl">Cette page s’est envolée</h1>
          <p lang="en" className="mt-2 font-serif text-2xl text-cocoa">This page has flown away</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={`${basePath}/fr/`} className={buttonVariants()}>Accueil</a>
            <a href={`${basePath}/en/`} lang="en" className={buttonVariants({ variant: "outline" })}>Home</a>
          </div>
        </main>
      </body>
    </html>
  );
}
