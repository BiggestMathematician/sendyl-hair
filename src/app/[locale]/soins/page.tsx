import type { Metadata } from "next";
import { ListingPage } from "@/components/shop/listing-page";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/soins">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  const { title, description } = t.shop.pages.care;
  return { title, description, alternates: alternates(locale, "/soins/") };
}

export default async function Page({ params }: PageProps<"/[locale]/soins">) {
  const { t } = await getI18n(params);
  const { title, eyebrow, intro } = t.shop.pages.care;
  return <ListingPage title={title} eyebrow={eyebrow} intro={intro} href="/soins/" preset="soins" wigFilters={false} />;
}
