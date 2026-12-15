import type { Metadata } from "next";
import { Checkout } from "@/components/checkout/checkout";

export const metadata: Metadata = { title: "Commande", robots: { index: false } };

export default function Page() {
  return (
    <div className="container-luxe py-12 lg:py-16">
      <h1 className="text-5xl">Finaliser ma commande</h1>
      <div className="mt-6 min-h-svh"><Checkout /></div>
    </div>
  );
}
