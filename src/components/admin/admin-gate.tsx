"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Admin } from "@/components/admin/admin";

// Démo : accès libre. Production : authentification Payload CMS (rôle admin)
export function AdminGate() {
  const [open, setOpen] = useState(false);
  if (open) return <Admin />;
  return (
    <div className="max-w-md bg-sand p-8">
      <p className="font-serif text-2xl">Accès démonstration</p>
      <p className="mt-2 text-sm text-cocoa">Les modifications sont enregistrées dans ce navigateur uniquement.</p>
      <Button className="mt-6" onClick={() => setOpen(true)}>Entrer dans l’administration</Button>
    </div>
  );
}
