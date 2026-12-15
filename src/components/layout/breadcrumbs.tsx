import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { siteUrl } from "@/lib/site";

export function Breadcrumbs({ items }: { items: { href: string; label: string }[] }) {
  const all = [{ href: "/", label: "Accueil" }, ...items];
  return (
    <nav aria-label="Fil d'Ariane" className="text-xs text-cocoa">
      <ol className="flex flex-wrap items-center gap-2">
        {all.map((item, i) => (
          <li key={item.href} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page">{item.label}</span>
            ) : (
              <Link href={item.href} className="link-underline">{item.label}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.label, item: `${siteUrl}${item.href}` })),
        }}
      />
    </nav>
  );
}
