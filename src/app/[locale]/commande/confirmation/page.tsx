import type { Metadata } from "next";
import { Suspense } from "react";
import { Confirmation } from "@/components/checkout/confirmation";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/commande/confirmation">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.checkout.meta.confirmedTitle, robots: { index: false }, alternates: alternates(locale, "/commande/confirmation/") };
}

export default function Page() {
  return (
    <div className="container-luxe py-16 lg:py-24">
      <Suspense>
        <Confirmation />
      </Suspense>
    </div>
  );
}
