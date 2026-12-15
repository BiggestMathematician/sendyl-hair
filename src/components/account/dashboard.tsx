"use client";

import Link from "next/link";
import { AuthForms } from "@/components/account/auth-forms";
import { OrderCard } from "@/components/account/order-card";
import { Outbox } from "@/components/account/outbox";
import { buttonVariants } from "@/components/ui/button";
import { useDb, useSession } from "@/stores/db";
import { useMounted } from "@/hooks/use-mounted";

export function Dashboard() {
  const session = useSession();
  // Vue de connexion prérendue, remplacée par le tableau de bord une fois la session lue
  const customer = useMounted() ? session : undefined;
  const orders = useDb((s) => s.orders);
  if (!customer)
    return (
      <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
        <div className="max-w-xl"><AuthForms /></div>
        <aside className="space-y-4 text-sm">
          <div className="bg-sand p-6">
            <h2 className="font-serif text-2xl">Commande sans compte ?</h2>
            <p className="mt-2 text-cocoa">Suivez-la avec votre numéro de commande et votre e-mail.</p>
            <Link href="/compte/commandes/" className={`${buttonVariants({ variant: "outline", size: "sm" })} mt-4`}>Suivre une commande</Link>
          </div>
          <div className="bg-sand p-6">
            <h2 className="font-serif text-2xl">Accessibilité</h2>
            <p className="mt-2 text-cocoa">Contraste renforcé, taille du texte, police lisible : réglez l’affichage selon vos besoins.</p>
            <Link href="/compte/accessibilite/" className={`${buttonVariants({ variant: "outline", size: "sm" })} mt-4`}>Réglages d’accessibilité</Link>
          </div>
        </aside>
      </div>
    );
  const mine = orders.filter((o) => o.email === customer.email);
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_24rem]">
      <div>
        <p className="font-serif text-3xl">Bonjour {customer.firstName},</p>
        <p className="mt-2 text-cocoa">Retrouvez vos commandes, vos informations et vos préférences.</p>
        <h2 className="eyebrow mt-10">Dernière commande</h2>
        <div className="mt-4">
          {mine[0] ? <OrderCard order={mine[0]} /> : <p className="text-cocoa">Vous n’avez pas encore passé de commande.</p>}
        </div>
      </div>
      <Outbox email={customer.email} />
    </div>
  );
}
