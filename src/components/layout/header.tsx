"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, ShoppingBag, User } from "lucide-react";
import { Brand } from "@/components/brand/logo";
import { ProductVisual } from "@/components/brand/product-visual";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { SearchDialog } from "@/components/layout/search-dialog";
import { mainNav, megaMenu } from "@/components/layout/nav-data";
import { featured } from "@/data/catalog";
import { useCart } from "@/stores/cart";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Link href={href} aria-label={label} className="grid size-11 place-items-center rounded-full transition-colors hover:bg-sand">
      {children}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const mounted = useMounted();
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.quantity, 0));
  const openCart = useCart((s) => s.setOpen);
  const [mega, setMega] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const megaRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && setMega(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const isActive = (href: string) => pathname.startsWith(href);
  const highlight = featured[0];

  return (
    <header className="sticky top-0 z-40 border-b border-linen/80 bg-ivory/90 backdrop-blur-md supports-[backdrop-filter]:bg-ivory/80">
      <div className="container-luxe grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-20">
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full hover:bg-sand xl:hidden"
            aria-label="Ouvrir le menu"
            aria-expanded={menu}
            onClick={() => setMenu(true)}
          >
            <Menu className="size-5" strokeWidth={1.4} />
          </button>
          <nav aria-label="Navigation principale" className="hidden xl:block">
            <ul className="flex items-center gap-6 xl:gap-8">
              {mainNav.slice(0, 4).map((item) =>
                item.mega ? (
                  <li
                    key={item.href}
                    ref={megaRef}
                    className="static"
                    onMouseEnter={() => setMega(true)}
                    onMouseLeave={() => setMega(false)}
                    onBlur={(e) => !megaRef.current?.contains(e.relatedTarget) && setMega(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={mega}
                      aria-controls="mega-menu"
                      onClick={() => setMega((v) => !v)}
                      className={cn("flex h-11 items-center gap-1 text-[0.78rem] uppercase tracking-[0.14em]", isActive(item.href) && "text-mocha-deep")}
                    >
                      {item.label}
                      <ChevronDown className={cn("size-3.5 transition-transform", mega && "rotate-180")} aria-hidden />
                    </button>
                    <div
                      id="mega-menu"
                      hidden={!mega}
                      className="absolute inset-x-0 top-full border-y border-linen bg-ivory shadow-[0_30px_60px_-30px_rgb(43_30_23/0.25)]"
                    >
                      <div className="container-luxe grid grid-cols-[1fr_1fr_1fr_1.1fr] gap-10 py-10">
                        {(
                          [
                            ["Textures", megaMenu.textures],
                            ["Type de perruque", megaMenu.types],
                            ["Longueur", megaMenu.lengths],
                          ] as const
                        ).map(([title, links]) => (
                          <div key={title}>
                            <p className="eyebrow mb-4">{title}</p>
                            <ul className="space-y-2.5">
                              {links.map((l) => (
                                <li key={l.href}>
                                  <Link href={l.href} onClick={() => setMega(false)} className="link-underline font-serif text-xl">
                                    {l.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <Link href={`/produit/${highlight.slug}/`} onClick={() => setMega(false)} className="group relative block overflow-hidden">
                          <ProductVisual visual={highlight.visuals[0]} className="aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.03]" />
                          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/80 to-transparent p-5 text-ivory">
                            <span className="eyebrow text-gold">Signature</span>
                            <span className="block font-serif text-2xl">{highlight.name}</span>
                          </span>
                        </Link>
                      </div>
                      <div className="container-luxe pb-8">
                        <Link href="/perruques/" onClick={() => setMega(false)} className="text-sm underline underline-offset-4">
                          Voir toutes les perruques
                        </Link>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn("link-underline whitespace-nowrap text-[0.78rem] uppercase tracking-[0.14em]", isActive(item.href) && "text-mocha-deep")}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>

        <Link href="/" aria-label="SENDYL Hair, retour à l'accueil" className="justify-self-center">
          <Brand decorative className="w-36 text-espresso sm:w-44 lg:w-52" />
        </Link>

        <div className="flex items-center justify-end gap-0.5">
          <button type="button" aria-label="Rechercher" onClick={() => setSearch(true)} className="grid size-11 place-items-center rounded-full hover:bg-sand">
            <Search className="size-5" strokeWidth={1.4} />
          </button>
          <span className="hidden sm:block">
            <IconLink href="/compte/" label="Mon compte">
              <User className="size-5" strokeWidth={1.4} />
            </IconLink>
          </span>
          <button
            type="button"
            onClick={() => openCart(true)}
            aria-label={`Panier, ${mounted ? count : 0} article${count > 1 ? "s" : ""}`}
            className="relative grid size-11 place-items-center rounded-full hover:bg-sand"
          >
            <ShoppingBag className="size-5" strokeWidth={1.4} />
            {mounted && count > 0 && (
              <span aria-hidden className="absolute right-1 top-1 grid min-w-4.5 place-items-center rounded-full bg-espresso px-1 text-[0.62rem] leading-4.5 text-ivory">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="left" className="w-[88%] bg-ivory p-0 sm:max-w-sm">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <nav aria-label="Navigation mobile" className="flex h-full flex-col overflow-y-auto px-7 pb-8 pt-16">
            <ul className="space-y-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setMenu(false)} className="block py-2.5 font-serif text-3xl">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="hairline my-8" />
            <p className="eyebrow mb-3">Textures</p>
            <ul className="grid grid-cols-2 gap-2">
              {megaMenu.textures.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setMenu(false)} className="block py-2 text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-auto space-y-3 pt-8 text-sm">
              <Link href="/compte/" onClick={() => setMenu(false)} className="flex items-center gap-3 py-2">
                <User className="size-4" strokeWidth={1.4} aria-hidden /> Mon compte
              </Link>
              <Brand shape="tagline" decorative className="w-48 text-mocha" />
            </div>
          </nav>
        </SheetContent>
      </Sheet>

      <SearchDialog open={search} onOpenChange={setSearch} />
    </header>
  );
}
