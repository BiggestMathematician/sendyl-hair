import type { Metadata } from "next";
import Link from "next/link";
import { Brand } from "@/components/brand/logo";
import { ContentPage } from "@/components/layout/content-page";

export const metadata: Metadata = {
  title: "La maison",
  description: "L'histoire et les engagements de SENDYL Hair, marque de perruques en fibre premium.",
  alternates: { canonical: "/a-propos/" },
};

export default function Page() {
  return (
    <ContentPage title="La maison SENDYL" eyebrow="Notre histoire" href="/a-propos/" intro="Une marque pensée pour sublimer chaque allure, avec exigence et simplicité.">
      <Brand shape="mark" className="mx-auto mb-12 w-40 text-mocha" />
      <h2>Notre vision</h2>
      <p><span className="todo">[Texte à fournir]</span> Présentez ici l’origine de SENDYL Hair, la fondatrice et ce qui a motivé la création de la marque.</p>
      <h2>Nos engagements</h2>
      <ul>
        <li>Des fibres premium sélectionnées pour leur douceur, leur tenue et leur rendu naturel.</li>
        <li>Des modèles faciles à poser, pensés pour le quotidien comme pour les grandes occasions.</li>
        <li>Un accompagnement personnalisé avant et après l’achat.</li>
      </ul>
      <h2>Le choix de l’indépendance</h2>
      <p>SENDYL Hair vend en direct sur sa propre boutique : vos données restent chez nous, jamais revendues, et chaque commande est préparée avec soin.</p>
      <p className="mt-8"><Link href="/perruques/">Découvrir la collection</Link></p>
    </ContentPage>
  );
}
