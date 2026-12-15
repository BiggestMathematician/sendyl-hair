import type { Metadata } from "next";
import { AccountShell } from "@/components/account/account-shell";
import { Orders } from "@/components/account/orders";

export const metadata: Metadata = { title: "Mes commandes", robots: { index: false } };

export default function Page() {
  return <AccountShell title="Mes commandes"><Orders /></AccountShell>;
}
