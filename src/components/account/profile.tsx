"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/account/auth-forms";
import { useDb, useSession } from "@/stores/db";

export function Profile() {
  const router = useRouter();
  const customer = useSession();
  const { updateCustomer, logout } = useDb();
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (!customer) router.replace("/compte/");
  }, [customer, router]);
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
      <TextField label="Prénom" name="firstName" defaultValue={customer.firstName} required autoComplete="given-name" />
      <TextField label="Nom" name="lastName" defaultValue={customer.lastName} required autoComplete="family-name" />
      <TextField label="Adresse e-mail" name="email" defaultValue={customer.email} disabled className="sm:col-span-2" hint="Pour modifier votre e-mail, contactez-nous." />
      <TextField label="Téléphone" name="phone" type="tel" defaultValue={customer.phone} autoComplete="tel" className="sm:col-span-2" />
      <TextField label="Adresse" name="line1" defaultValue={a?.line1} autoComplete="address-line1" className="sm:col-span-2" />
      <TextField label="Complément" name="line2" defaultValue={a?.line2} autoComplete="address-line2" className="sm:col-span-2" />
      <TextField label="Code postal" name="postalCode" defaultValue={a?.postalCode} autoComplete="postal-code" />
      <TextField label="Ville" name="city" defaultValue={a?.city} autoComplete="address-level2" />
      <TextField label="Pays" name="country" defaultValue={a?.country ?? "France"} autoComplete="country-name" className="sm:col-span-2" />
      <label className="flex items-center gap-3 text-sm sm:col-span-2">
        <input type="checkbox" name="newsletter" defaultChecked={customer.newsletter} className="size-4.5 accent-espresso" /> Recevoir la newsletter
      </label>
      <p role="status" className="text-sm sm:col-span-2">{saved && "Vos informations ont été enregistrées."}</p>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <Button type="submit">Enregistrer</Button>
        <Button type="button" variant="outline" onClick={() => { logout(); router.push("/"); }}>
          <LogOut aria-hidden /> Se déconnecter
        </Button>
      </div>
    </form>
  );
}
