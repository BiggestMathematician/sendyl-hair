import type { Metadata } from "next";
import { AdminGate } from "@/components/admin/admin-gate";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/admin">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.admin.page.title, alternates: alternates(locale, "/admin/"), robots: { index: false, follow: false } };
}

export default async function Page({ params }: PageProps<"/[locale]/admin">) {
  const { t } = await getI18n(params);
  return (
    <div className="container-luxe py-14">
      <p className="eyebrow">{t.admin.page.eyebrow}</p>
      <h1 className="mt-3 text-5xl">{t.admin.page.title}</h1>
      <p className="mt-4 max-w-3xl text-sm text-cocoa">{t.admin.page.intro}</p>
      <div className="mt-10"><AdminGate /></div>
    </div>
  );
}
