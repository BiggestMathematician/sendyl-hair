import type { Metadata } from "next";
import { ContentPage } from "@/components/layout/content-page";
import { shippingMethods } from "@/data/catalog";
import { formatPrice, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Livraison & retours",
  description: "Modes et délais de livraison, frais de port, retours et remboursements SENDYL Hair.",
  alternates: { canonical: "/livraison-retours/" },
};

export default function Page() {
  return (
    <ContentPage title="Livraison & retours" eyebrow="Aide" href="/livraison-retours/">
      <h2>Livraison</h2>
      <ul>
        {shippingMethods.map((m) => (
          <li key={m.id}>{m.name} ({m.carrier}) : {m.delay}, {formatPrice(m.price)}</li>
        ))}
      </ul>
      <p>Livraison standard offerte dès {site.freeShippingThreshold} € d’achat. Commandes expédiées sous 24 h ouvrées avec numéro de suivi.</p>
      <h2>Retours</h2>
      <p>Vous disposez de 14 jours après réception pour nous retourner un article. Pour des raisons d’hygiène, les perruques doivent être non portées, dans leur emballage d’origine avec le filet de protection.</p>
      <h2>Remboursement</h2>
      <p>Le remboursement est effectué sur le moyen de paiement d’origine sous 14 jours après réception et contrôle du retour.</p>
    </ContentPage>
  );
}
