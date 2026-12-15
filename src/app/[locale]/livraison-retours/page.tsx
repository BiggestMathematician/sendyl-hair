import type { Metadata } from "next";
import { ContentPage, rich } from "@/components/layout/content-page";
import { shippingMethods, zones } from "@/data/shipping";
import { intlLocale } from "@/i18n/config";
import { alternates, getI18n } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[locale]/livraison-retours">): Promise<Metadata> {
  const { locale, t } = await getI18n(params);
  return { title: t.pages.shipping.title, description: t.pages.shipping.description, alternates: alternates(locale, "/livraison-retours/") };
}

export default async function Page({ params }: PageProps<"/[locale]/livraison-retours">) {
  const { locale, t, price } = await getI18n(params);
  const p = t.pages.shipping;
  const region = new Intl.DisplayNames([intlLocale[locale]], { type: "region" });
  return (
    <ContentPage title={p.title} eyebrow={p.eyebrow} href="/livraison-retours/">
      <h2>{p.delivery}</h2>
      <p>{p.deliveryText}</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-xl text-left text-sm text-cocoa">
          <caption className="sr-only">{p.table.caption}</caption>
          <thead>
            <tr className="border-b border-linen text-xs uppercase tracking-[0.12em]">
              {[p.table.zone, p.table.method, p.table.carrier, p.table.delay, p.table.rate].map((h) => (
                <th key={h} scope="col" className="py-3 pr-4 font-normal">{h}</th>
              ))}
            </tr>
          </thead>
          {zones.map((z) => {
            const methods = shippingMethods.filter((m) => m.zone === z.id);
            return (
              <tbody key={z.id} className="border-b border-linen">
                {methods.map((m, i) => (
                  <tr key={m.id}>
                    {i === 0 && (
                      <th scope="rowgroup" rowSpan={methods.length} className="py-3 pr-4 align-top font-normal text-espresso">
                        {p.zones[z.id]}
                        {z.freeFrom && <span className="block text-xs text-cocoa">{p.freeFrom(price(z.freeFrom))}</span>}
                      </th>
                    )}
                    <td className="py-3 pr-4">{p.kinds[m.kind]}</td>
                    <td className="py-3 pr-4">{m.carrier}</td>
                    <td className="py-3 pr-4">{p.days(...m.days)}</td>
                    <td className="py-3 text-espresso">{price(m.price)}</td>
                  </tr>
                ))}
              </tbody>
            );
          })}
        </table>
      </div>
      <p className="mt-4 text-sm">{p.indicative}</p>
      <h3>{p.countries}</h3>
      <ul>
        {zones.map((z) => (
          <li key={z.id}>{p.served(p.zones[z.id], z.countries.map((c) => region.of(c) ?? c).sort((a, b) => a.localeCompare(b, locale)).join(", "))}</li>
        ))}
      </ul>
      <h2>{p.taxes}</h2>
      {p.taxesText.map((b) => <p key={b}>{b}</p>)}
      <h2>{p.returns}</h2>
      {p.returnsText.map((b) => <p key={b}>{rich(b)}</p>)}
      <h2>{p.refund}</h2>
      <p>{p.refundText}</p>
    </ContentPage>
  );
}
