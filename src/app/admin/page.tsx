import type { Metadata } from "next";
import { AdminGate } from "@/components/admin/admin-gate";

export const metadata: Metadata = { title: "Administration", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <div className="container-luxe py-14">
      <p className="eyebrow">Back-office · aperçu</p>
      <h1 className="mt-3 text-5xl">Administration</h1>
      <p className="mt-4 max-w-3xl text-sm text-cocoa">
        Aperçu fonctionnel de l’administration, branché sur le back-end simulé. En production, cet espace sera Payload CMS
        (connexion sécurisée, rôles, médiathèque, collections Produits, Commandes, Clientes, Avis, Codes promo) et Stripe pour les remboursements.
      </p>
      <div className="mt-10"><AdminGate /></div>
    </div>
  );
}
