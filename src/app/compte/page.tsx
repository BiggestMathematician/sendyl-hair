import type { Metadata } from "next";
import { AccountShell } from "@/components/account/account-shell";
import { Dashboard } from "@/components/account/dashboard";

export const metadata: Metadata = { title: "Mon compte", robots: { index: false } };

export default function Page() {
  return <AccountShell title="Bienvenue" gate={false}><Dashboard /></AccountShell>;
}
