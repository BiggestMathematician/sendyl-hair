import type { Metadata } from "next";
import { ContentPage } from "@/components/layout/content-page";

export const metadata: Metadata = { title: "Mentions légales", alternates: { canonical: "/mentions-legales/" } };

export default function Page() {
  return (
    <ContentPage title="Mentions légales" href="/mentions-legales/">
      <h2>Éditeur</h2>
      <p><span className="todo">[Raison sociale, forme juridique, capital, adresse du siège, SIRET, TVA intracommunautaire, directrice de publication]</span></p>
      <h2>Hébergement</h2>
      <p><span className="todo">[Nom, adresse et contact de l’hébergeur (VPS)]</span></p>
      <h2>Propriété intellectuelle</h2>
      <p>La marque SENDYL Hair®, son logo et l’ensemble des contenus du site sont protégés. Toute reproduction sans autorisation est interdite.</p>
    </ContentPage>
  );
}
