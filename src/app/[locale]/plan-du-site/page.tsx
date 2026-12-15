import type { Metadata } from "next";
import Link from "@/i18n/link";
import { ContentPage } from "@/components/layout/content-page";
import { getCollections, getProducts } from "@/data/catalog";
import { footerNav, mainNav } from "@/components/layout/nav-data";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/plan-du-site">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.pages.sitemap.title, description: t.pages.sitemap.description, alternates: alternates(locale, "/plan-du-site/") };
}

export default async function Page({ params }: PageProps<"/[locale]/plan-du-site">) {
  const { locale, t } = await getI18n(params);
  const p = t.pages.sitemap;
  return (
    <ContentPage title={p.title} href="/plan-du-site/">
      <h2>{t.common.footer.shop}</h2>
      <ul>{mainNav(t).map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
      <h2>{p.collections}</h2>
      <ul>{getCollections(locale).map((c) => <li key={c.slug}><Link href={`/collections/${c.slug}/`}>{c.name}</Link></li>)}</ul>
      <h2>{p.products}</h2>
      <ul>{getProducts(locale).map((pr) => <li key={pr.id}><Link href={`/produit/${pr.slug}/`}>{pr.name}</Link></li>)}</ul>
      {footerNav(t).slice(1).map((col) => (
        <section key={col.title}>
          <h2>{col.title}</h2>
          <ul>{col.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        </section>
      ))}
    </ContentPage>
  );
}
