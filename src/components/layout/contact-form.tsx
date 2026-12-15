"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TextField } from "@/components/account/auth-forms";

export function ContactForm() {
  const id = useId();
  const [sent, setSent] = useState(false);
  if (sent) return <p role="status" className="bg-sand p-6">Merci, votre message a bien été envoyé. Nous revenons vers vous très vite.</p>;
  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <TextField label="Prénom et nom" name="name" required autoComplete="name" />
      <TextField label="Adresse e-mail" name="email" type="email" required autoComplete="email" />
      <TextField label="N° de commande" name="order" className="sm:col-span-2" hint="Facultatif" />
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor={id}>Message</Label>
        <Textarea id={id} name="message" required rows={6} />
      </div>
      <Button type="submit" className="w-fit">Envoyer</Button>
    </form>
  );
}
