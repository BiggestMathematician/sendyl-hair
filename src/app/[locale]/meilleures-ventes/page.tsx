import type { Metadata } from "next";
import { ListingPage } from "@/components/shop/listing-page";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/meilleures-ventes">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  const { title, description } = t.shop.pages.bestSellers;
  return { title, description, alternates: alternates(locale, "/meilleures-ventes/") };
}

export default async function Page({ params }: PageProps<"/[locale]/meilleures-ventes">) {
  const { t } = await getI18n(params);
  const { title, eyebrow, intro } = t.shop.pages.bestSellers;
  return <ListingPage title={title} eyebrow={eyebrow} intro={intro} href="/meilleures-ventes/" preset="meilleures-ventes" />;
}
