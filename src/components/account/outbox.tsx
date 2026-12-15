"use client";

import { Mail } from "lucide-react";
import { useDb } from "@/stores/db";

// Boîte d'envoi simulée : aperçu des e-mails transactionnels (Resend en production)
export function Outbox({ email }: { email?: string }) {
  const outbox = useDb((s) => s.outbox).filter((m) => !email || m.to === email);
  return (
    <section aria-labelledby="outbox-title" className="bg-card p-6 ring-1 ring-linen">
      <h2 id="outbox-title" className="flex items-center gap-2 font-serif text-2xl">
        <Mail className="size-5 text-gold-deep" aria-hidden strokeWidth={1.3} /> E-mails reçus <span className="font-sans text-xs text-cocoa">(démo)</span>
      </h2>
      {outbox.length === 0 ? (
        <p className="mt-4 text-sm text-cocoa">Aucun e-mail pour le moment.</p>
      ) : (
        <ul className="mt-4 divide-y divide-linen text-sm">
          {outbox.slice(0, 12).map((m) => (
            <li key={m.id} className="py-3">
              <p className="font-medium">{m.subject}</p>
              <p className="text-cocoa">{m.body}</p>
              <p className="mt-1 text-xs text-cocoa">À {m.to} · {new Date(m.sentAt).toLocaleString("fr-FR")}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
