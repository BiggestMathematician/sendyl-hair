"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Admin } from "@/components/admin/admin";
import { useI18n } from "@/i18n/context";

// Démo : accès libre. Production : authentification Payload CMS (rôle admin)
export function AdminGate() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  if (open) return <Admin />;
  return (
    <div className="max-w-md bg-sand p-8">
      <p className="font-serif text-2xl">{t.admin.gate.title}</p>
      <p className="mt-2 text-sm text-cocoa">{t.admin.gate.text}</p>
      <Button className="mt-6" onClick={() => setOpen(true)}>{t.admin.gate.enter}</Button>
    </div>
  );
}
