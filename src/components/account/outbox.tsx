"use client";

import { Mail } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { useDb } from "@/stores/db";

// Boîte d'envoi simulée : aperçu des e-mails transactionnels (Resend en production)
export function Outbox({ email }: { email?: string }) {
  const { t, date } = useI18n();
  const o = t.account.outbox;
  const outbox = useDb((s) => s.outbox).filter((m) => !email || m.to === email);
  return (
    <section aria-labelledby="outbox-title" className="bg-card p-6 ring-1 ring-linen">
      <h2 id="outbox-title" className="flex items-center gap-2 font-serif text-2xl">
        <Mail className="size-5 text-gold-deep" aria-hidden strokeWidth={1.3} /> {o.title} <span className="font-sans text-xs text-cocoa">{o.demo}</span>
      </h2>
      {outbox.length === 0 ? (
        <p className="mt-4 text-sm text-cocoa">{o.empty}</p>
      ) : (
        <ul className="mt-4 divide-y divide-linen text-sm">
          {outbox.slice(0, 12).map((m) => (
            <li key={m.id} className="py-3">
              <p className="font-medium">{m.subject}</p>
              <p className="text-cocoa">{m.body}</p>
              <p className="mt-1 text-xs text-cocoa">{o.to(m.to, date(m.sentAt, { dateStyle: "short", timeStyle: "short" }))}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
