import type { Metadata } from "next";
import { ChangePasswordForm } from "@/ui/components/change-password-form";
import { PageHeader } from "@/ui/components/page-header";

export const metadata: Metadata = { title: "Cambiar contraseña" };

/** Página para cambiar la contraseña de la cuenta en sesión. */
export default function ChangePasswordPage() {
  return (
    <div className="stack-loose">
      <PageHeader title="Cambiar contraseña" description="Elige una contraseña segura que no uses en otros servicios." />
      <section className="card">
        <ChangePasswordForm />
      </section>
    </div>
  );
}
