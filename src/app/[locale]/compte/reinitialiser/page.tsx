import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountShell } from "@/components/account/account-shell";
import { ResetPasswordForm } from "@/components/account/auth-forms";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/compte/reinitialiser">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.account.titles.reset, robots: { index: false }, alternates: alternates(locale, "/compte/reinitialiser/") };
}

export default async function Page({ params }: PageProps<"/[locale]/compte/reinitialiser">) {
  const { t } = await getI18n(params);
  return (
    <AccountShell title={t.account.titles.reset}>
      <div className="max-w-md">
        <Suspense><ResetPasswordForm /></Suspense>
      </div>
    </AccountShell>
  );
}
