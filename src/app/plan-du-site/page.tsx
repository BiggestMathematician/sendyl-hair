import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { collections, products } from "@/data/catalog";
import { footerNav, mainNav } from "@/components/layout/nav-data";

export const metadata: Metadata = { title: "Plan du site", alternates: { canonical: "/plan-du-site/" } };

export default function Page() {
  return (
    <ContentPage title="Plan du site" href="/plan-du-site/">
      <h2>Boutique</h2>
      <ul>{mainNav.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
      <h2>Collections</h2>
      <ul>{collections.map((c) => <li key={c.slug}><Link href={`/collections/${c.slug}/`}>{c.name}</Link></li>)}</ul>
      <h2>Produits</h2>
      <ul>{products.map((p) => <li key={p.id}><Link href={`/produit/${p.slug}/`}>{p.name}</Link></li>)}</ul>
      {footerNav.slice(1).map((col) => (
        <section key={col.title}>
          <h2>{col.title}</h2>
          <ul>{col.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        </section>
      ))}
    </ContentPage>
  );
}
