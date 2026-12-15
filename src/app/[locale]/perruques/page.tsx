import type { Metadata } from "next";
import { ListingPage } from "@/components/shop/listing-page";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/perruques">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  const { title, description } = t.shop.pages.wigs;
  return { title, description, alternates: alternates(locale, "/perruques/") };
}

export default async function Page({ params }: PageProps<"/[locale]/perruques">) {
  const { t } = await getI18n(params);
  const { title, eyebrow, intro } = t.shop.pages.wigs;
  return <ListingPage title={title} eyebrow={eyebrow} intro={intro} href="/perruques/" preset="perruques" />;
}
