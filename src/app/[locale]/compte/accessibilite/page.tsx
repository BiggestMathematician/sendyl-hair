import type { Metadata } from "next";
import { AccountShell } from "@/components/account/account-shell";
import { A11ySettings } from "@/components/account/a11y-settings";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/compte/accessibilite">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.account.titles.accessibility, description: t.account.a11yDescription, alternates: alternates(locale, "/compte/accessibilite/") };
}

export default async function Page({ params }: PageProps<"/[locale]/compte/accessibilite">) {
  const { t } = await getI18n(params);
  return <AccountShell title={t.account.titles.accessibility} gate={false}><A11ySettings /></AccountShell>;
}
