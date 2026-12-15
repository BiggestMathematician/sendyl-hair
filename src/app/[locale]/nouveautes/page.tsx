import type { Metadata } from "next";
import { ListingPage } from "@/components/shop/listing-page";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/nouveautes">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  const { title, description } = t.shop.pages.new;
  return { title, description, alternates: alternates(locale, "/nouveautes/") };
}

export default async function Page({ params }: PageProps<"/[locale]/nouveautes">) {
  const { t } = await getI18n(params);
  const { title, eyebrow, intro } = t.shop.pages.new;
  return <ListingPage title={title} eyebrow={eyebrow} intro={intro} href="/nouveautes/" preset="nouveautes" />;
}
