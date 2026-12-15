"use client";

import { usePathname } from "next/navigation";
import Link from "@/i18n/link";
import { useI18n } from "@/i18n/context";
import { stripLocale } from "@/i18n/config";
import { useMounted } from "@/hooks/use-mounted";
import { useSession } from "@/stores/db";
import { cn } from "@/lib/utils";

const links = [
  { href: "/compte/", key: "dashboard" },
  { href: "/compte/commandes/", key: "orders" },
  { href: "/compte/profil/", key: "profile" },
  { href: "/compte/accessibilite/", key: "accessibility" },
] as const;

export function AccountShell({ title, children, gate = true }: { title: string; children: React.ReactNode; gate?: boolean }) {
  const { t } = useI18n();
  const pathname = stripLocale(usePathname());
  const customer = useSession();
  const mounted = useMounted();
  return (
    <div className="container-luxe py-14 lg:py-20">
      <p className="eyebrow">{t.account.titles.account}</p>
      <h1 className="mt-3 text-5xl">{title}</h1>
      {mounted && customer && (
        <nav aria-label={t.account.nav.label} className="mt-8 border-b border-linen">
          <ul className="-mb-px flex gap-6 overflow-x-auto">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className={cn("block whitespace-nowrap border-b-2 py-3 text-[0.78rem] uppercase tracking-[0.14em]", pathname === l.href ? "border-espresso" : "border-transparent text-cocoa")}
                >
                  {t.account.nav[l.key]}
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
