"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AccountShell } from "@/components/account/account-shell";
import { ResetPasswordForm } from "@/components/account/auth-forms";

function Form() {
  return <ResetPasswordForm token={useSearchParams().get("token") ?? ""} />;
}

export default function Page() {
  return (
    <AccountShell title="Nouveau mot de passe">
      <div className="max-w-md">
        <Suspense><Form /></Suspense>
      </div>
    </AccountShell>
  );
}
