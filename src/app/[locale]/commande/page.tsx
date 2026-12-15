import type { Metadata } from "next";
import { Checkout } from "@/components/checkout/checkout";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/commande">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.checkout.meta.title, robots: { index: false }, alternates: alternates(locale, "/commande/") };
}

export default async function Page({ params }: PageProps<"/[locale]/commande">) {
  const { t } = await getI18n(params);
  return (
    <div className="container-luxe py-12 lg:py-16">
      <h1 className="text-5xl">{t.checkout.heading}</h1>
      <div className="mt-6 min-h-svh"><Checkout /></div>
    </div>
  );
}
