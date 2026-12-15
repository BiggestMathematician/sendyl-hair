import type { Metadata } from "next";
import { AccountShell } from "@/components/account/account-shell";
import { Orders } from "@/components/account/orders";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/compte/commandes">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.account.titles.orders, robots: { index: false }, alternates: alternates(locale, "/compte/commandes/") };
}

export default async function Page({ params }: PageProps<"/[locale]/compte/commandes">) {
  const { t } = await getI18n(params);
  return <AccountShell title={t.account.titles.orders}><Orders /></AccountShell>;
}
