"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMounted } from "@/hooks/use-mounted";
import { useSession } from "@/stores/db";
import { cn } from "@/lib/utils";

const links = [
  { href: "/compte/", label: "Tableau de bord" },
  { href: "/compte/commandes/", label: "Commandes" },
  { href: "/compte/profil/", label: "Profil" },
  { href: "/compte/accessibilite/", label: "Accessibilité" },
];

export function AccountShell({ title, children, gate = true }: { title: string; children: React.ReactNode; gate?: boolean }) {
  const pathname = usePathname();
  const customer = useSession();
  const mounted = useMounted();
  return (
    <div className="container-luxe py-14 lg:py-20">
      <p className="eyebrow">Mon compte</p>
      <h1 className="mt-3 text-5xl">{title}</h1>
      {mounted && customer && (
        <nav aria-label="Espace client" className="mt-8 border-b border-linen">
          <ul className="-mb-px flex gap-6 overflow-x-auto">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className={cn("block whitespace-nowrap border-b-2 py-3 text-[0.78rem] uppercase tracking-[0.14em]", pathname === l.href ? "border-espresso" : "border-transparent text-cocoa")}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="mt-10 min-h-svh">{mounted || !gate ? children : null}</div>
    </div>
  );
}
