import Link from "next/link";
import { Brand } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-luxe flex flex-col items-center py-28 text-center">
      <Brand shape="mark" decorative className="w-28 text-mocha" />
      <p className="eyebrow mt-8">Erreur 404</p>
      <h1 className="mt-4 text-5xl">Cette page s’est envolée</h1>
      <p className="mt-4 text-cocoa">La page demandée n’existe pas ou a été déplacée.</p>
      <Link href="/" className={`${buttonVariants()} mt-10`}>Retour à l’accueil</Link>
    </div>
  );
}
