import type { Metadata } from "next";
import { AccountShell } from "@/components/account/account-shell";
import { Dashboard } from "@/components/account/dashboard";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/compte">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.account.titles.account, robots: { index: false }, alternates: alternates(locale, "/compte/") };
}

export default async function Page({ params }: PageProps<"/[locale]/compte">) {
  const { t } = await getI18n(params);
  return <AccountShell title={t.account.titles.welcome} gate={false}><Dashboard /></AccountShell>;
}
