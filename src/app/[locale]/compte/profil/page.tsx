import type { Metadata } from "next";
import { AccountShell } from "@/components/account/account-shell";
import { Profile } from "@/components/account/profile";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/compte/profil">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.account.titles.profile, robots: { index: false }, alternates: alternates(locale, "/compte/profil/") };
}

export default async function Page({ params }: PageProps<"/[locale]/compte/profil">) {
  const { t } = await getI18n(params);
  return <AccountShell title={t.account.titles.profile}><Profile /></AccountShell>;
}
