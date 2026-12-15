"use client";

import { use } from "react";
import { I18nContext } from "@/i18n/context";
import type { ClientDictionary } from "@/i18n/fr/client";

// Chargé à la demande : chaque langue a son propre fichier, le navigateur ne télécharge que la sienne
let dictionary: Promise<ClientDictionary> | undefined;
const load = () => (dictionary ??= import("@/i18n/fr/client").then((m) => m.default));

export function ProviderFr({ children }: { children: React.ReactNode }) {
  return <I18nContext value={{ locale: "fr", t: use(load()) }}>{children}</I18nContext>;
}
