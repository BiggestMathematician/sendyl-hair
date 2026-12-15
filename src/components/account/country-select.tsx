"use client";

import { useId, useMemo } from "react";
import { Label } from "@/components/ui/label";
import { countries } from "@/data/shipping";
import { intlLocale } from "@/i18n/config";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

// Liste des pays livrés, triée selon leur nom dans la langue affichée
export function CountrySelect({ label, className, ...props }: React.ComponentProps<"select"> & { label: string }) {
  const id = useId();
  const { locale } = useI18n();
  const options = useMemo(() => {
    const names = new Intl.DisplayNames([intlLocale[locale]], { type: "region" });
    return countries.map((code) => ({ code, name: names.of(code) ?? code })).sort((a, b) => a.name.localeCompare(b.name, intlLocale[locale]));
  }, [locale]);
  return (
    <div className={cn("grid gap-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      <select id={id} name="country" autoComplete="country" className="h-11 border border-input bg-transparent px-3 text-sm" {...props}>
        {options.map((o) => <option key={o.code} value={o.code}>{o.name}</option>)}
      </select>
    </div>
  );
}

// Code pays valide, sinon France
export const countryOr = (code?: string) => (code && countries.includes(code) ? code : "FR");
