import { Lock, PackageCheck, RotateCcw, Sparkles } from "lucide-react";

const items = [
  { icon: Sparkles, title: "Fibre premium", text: "Douce, naturelle et résistante à la chaleur." },
  { icon: PackageCheck, title: "Expédition soignée", text: "Colis suivi, emballage protecteur." },
  { icon: RotateCcw, title: "Retours 14 jours", text: "Perruque non portée, dans son emballage." },
  { icon: Lock, title: "Paiement sécurisé", text: "Stripe, CB, Apple Pay et Google Pay." },
];

export function Reassurance() {
  return (
    <section aria-label="Nos engagements" className="border-y border-linen">
      <ul className="container-luxe grid grid-cols-2 gap-y-10 py-14 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex flex-col items-center px-4 text-center">
            <Icon className="size-6 text-gold-deep" strokeWidth={1.2} aria-hidden />
            <h3 className="mt-4 font-serif text-xl">{title}</h3>
            <p className="mt-1 text-sm text-cocoa">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
