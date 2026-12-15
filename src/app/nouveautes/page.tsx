import type { Metadata } from "next";
import { ListingPage } from "@/components/shop/listing-page";

export const metadata: Metadata = {
  title: "Nouveautés",
  description: "Les dernières perruques et nouveaux soins SENDYL Hair.",
  alternates: { canonical: "/nouveautes/" },
};

export default function Page() {
  return <ListingPage title="Nouveautés" eyebrow="Tout juste arrivées" intro="Découvrez en avant-première nos derniers modèles et soins." href="/nouveautes/" preset="nouveautes" />;
}
