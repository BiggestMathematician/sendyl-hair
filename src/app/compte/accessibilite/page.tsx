import type { Metadata } from "next";
import { AccountShell } from "@/components/account/account-shell";
import { A11ySettings } from "@/components/account/a11y-settings";

export const metadata: Metadata = {
  title: "Accessibilité",
  description: "Réglages d'affichage accessibles (RGAA) : contraste, taille du texte, police lisible, animations.",
  alternates: { canonical: "/compte/accessibilite/" },
};

export default function Page() {
  return <AccountShell title="Accessibilité" gate={false}><A11ySettings /></AccountShell>;
}
