import type { Metadata } from "next";
import { AccountShell } from "@/components/account/account-shell";
import { Profile } from "@/components/account/profile";

export const metadata: Metadata = { title: "Mon profil", robots: { index: false } };

export default function Page() {
  return <AccountShell title="Mon profil"><Profile /></AccountShell>;
}
