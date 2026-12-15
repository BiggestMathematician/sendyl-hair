import type { Metadata } from "next";
import { CartPage } from "@/components/shop/cart-page";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/panier">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.shop.pages.cart, robots: { index: false }, alternates: alternates(locale, "/panier/") };
}

export default function Page() {
  return <CartPage />;
}
