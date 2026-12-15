"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/account/auth-forms";
import { OrderCard } from "@/components/account/order-card";
import { useDb, useSession } from "@/stores/db";
import type { Order } from "@/lib/types";

export function Orders() {
  const customer = useSession();
  const orders = useDb((s) => s.orders);
  const [found, setFound] = useState<Order | null | undefined>();

  if (customer) {
    const mine = orders.filter((o) => o.email === customer.email);
    return mine.length ? (
      <ul className="space-y-6">{mine.map((o) => <li key={o.id}><OrderCard order={o} /></li>)}</ul>
    ) : (
      <p className="text-cocoa">Aucune commande pour le moment.</p>
    );
  }

  return (
    <div className="max-w-xl">
      <form
        className="grid gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const n = String(f.get("number")).trim().toUpperCase();
          const email = String(f.get("email")).trim().toLowerCase();
          setFound(orders.find((o) => o.number === n && o.email.toLowerCase() === email) ?? null);
        }}
      >
        <h2 className="text-3xl">Suivre une commande</h2>
        <TextField label="Numéro de commande" name="number" required placeholder="SH-1001" />
        <TextField label="Adresse e-mail" name="email" type="email" required autoComplete="email" />
        <Button type="submit" className="w-fit">Rechercher</Button>
      </form>
      <div role="status" className="mt-8">
        {found === null && <p className="text-destructive">Aucune commande ne correspond à ces informations.</p>}
        {found && <OrderCard order={found} />}
      </div>
    </div>
  );
}
