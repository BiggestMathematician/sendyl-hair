"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/account/auth-forms";
import { CountrySelect, countryOr } from "@/components/account/country-select";
import { useI18n } from "@/i18n/context";
import { useDb, useSession } from "@/stores/db";

export function Profile() {
  const router = useRouter();
  const { t, href } = useI18n();
  const { fields, profile } = t.account;
  const customer = useSession();
  const { updateCustomer, logout } = useDb();
  const [saved, setSaved] = useState(false);
  const login = href("/compte/");
  useEffect(() => {
    if (!customer) router.replace(login);
  }, [customer, router, login]);
  if (!customer) return null;
  const a = customer.address;
  return (
    <form
      className="grid max-w-2xl gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
        updateCustomer({
          firstName: f.firstName,
          lastName: f.lastName,
          phone: f.phone,
          newsletter: !!f.newsletter,
          address: { firstName: f.firstName, lastName: f.lastName, line1: f.line1, line2: f.line2, postalCode: f.postalCode, city: f.city, country: f.country, phone: f.phone },
        });
        setSaved(true);
      }}
    >
      <TextField label={fields.firstName} name="firstName" defaultValue={customer.firstName} required autoComplete="given-name" />
      <TextField label={fields.lastName} name="lastName" defaultValue={customer.lastName} required autoComplete="family-name" />
      <TextField label={fields.email} name="email" defaultValue={customer.email} disabled className="sm:col-span-2" hint={profile.emailHint} />
      <TextField label={fields.phone} name="phone" type="tel" defaultValue={customer.phone} autoComplete="tel" className="sm:col-span-2" />
      <TextField label={fields.line1} name="line1" defaultValue={a?.line1} autoComplete="address-line1" className="sm:col-span-2" />
      <TextField label={fields.line2} name="line2" defaultValue={a?.line2} autoComplete="address-line2" className="sm:col-span-2" />
      <TextField label={fields.postalCode} name="postalCode" defaultValue={a?.postalCode} autoComplete="postal-code" />
      <TextField label={fields.city} name="city" defaultValue={a?.city} autoComplete="address-level2" />
      <CountrySelect label={fields.country} defaultValue={countryOr(a?.country)} className="sm:col-span-2" />
      <label className="flex items-center gap-3 text-sm sm:col-span-2">
        <input type="checkbox" name="newsletter" defaultChecked={customer.newsletter} className="size-4.5 accent-espresso" /> {profile.newsletter}
      </label>
      <p role="status" className="text-sm sm:col-span-2">{saved && profile.saved}</p>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <Button type="submit">{t.account.auth.save}</Button>
        <Button type="button" variant="outline" onClick={() => { logout(); router.push(href("/")); }}>
          <LogOut aria-hidden /> {profile.logout}
        </Button>
      </div>
    </form>
  );
}
