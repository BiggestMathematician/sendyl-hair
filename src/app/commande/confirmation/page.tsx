import type { Metadata } from "next";
import { Suspense } from "react";
import { Confirmation } from "@/components/checkout/confirmation";

export const metadata: Metadata = { title: "Commande confirmée", robots: { index: false } };

export default function Page() {
  return (
    <div className="container-luxe py-16 lg:py-24">
      <Suspense>
        <Confirmation />
      </Suspense>
    </div>
  );
}
