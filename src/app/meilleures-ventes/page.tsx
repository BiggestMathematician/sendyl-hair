import type { Metadata } from "next";
import { ListingPage } from "@/components/shop/listing-page";

export const metadata: Metadata = {
  title: "Meilleures ventes",
  description: "Les perruques et soins SENDYL Hair préférés de nos clientes.",
  alternates: { canonical: "/meilleures-ventes/" },
};

export default function Page() {
  return <ListingPage title="Meilleures ventes" eyebrow="Les plus aimées" intro="Les modèles plébiscités par notre communauté." href="/meilleures-ventes/" preset="meilleures-ventes" />;
}
