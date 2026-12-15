import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingPage } from "@/components/shop/listing-page";
import { getCollections } from "@/data/catalog";
import { alternates, getI18n } from "@/i18n/server";

export const dynamicParams = false;
export const generateStaticParams = () => getCollections("fr").map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/[locale]/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await getI18n(params);
  const c = getCollections(locale).find((x) => x.slug === slug);
  return c ? { title: t.shop.pages.collection.title(c.name), description: c.description, alternates: alternates(locale, `/collections/${c.slug}/`) } : {};
}

export default async function Page({ params }: PageProps<"/[locale]/collections/[slug]">) {
  const { slug } = await params;
  const { locale, t } = await getI18n(params);
  const c = getCollections(locale).find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <ListingPage
      title={c.name}
      eyebrow={t.shop.pages.collection.eyebrow}
      intro={c.description}
      href={`/collections/${c.slug}/`}
      preset={`collection:${c.slug}`}
      parent={{ href: "/perruques/", label: t.common.nav.wigs }}
    />
  );
}
