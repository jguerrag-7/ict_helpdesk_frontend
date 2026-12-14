import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ForbiddenError } from "@/modules/shared/domain/errors";
import { ForbiddenNotice } from "@/ui/components/forbidden-notice";
import { LoadingBlock } from "@/ui/components/loading-block";
import { PageHeader } from "@/ui/components/page-header";
import { UserForm } from "@/ui/components/user-form";
import { formatDateTime } from "@/ui/lib/format";
import { runQuery } from "@/ui/lib/error-routing";
import { parseId } from "@/ui/lib/search-params";
import { getContainer, getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Editar cuenta" };

async function EditUserContent({ params }: { params: Promise<{ id: string }> }) {
  const id = parseId((await params).id);
  if (id === null) {
    notFound();
  }
  const profile = await runQuery(getCurrentProfile);
  if (!profile.permissions.users.update) {
    return <ForbiddenNotice />;
  }
  const container = await getContainer();
  let account;
  try {
    account = await runQuery(() => container.users.get.execute(id));
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return <ForbiddenNotice />;
    }
    throw error;
  }
  return (
    <>
      <p className="muted">
        Cuenta creada el {formatDateTime(account.dateJoined)} · Último ingreso: {formatDateTime(account.lastLogin, "nunca")}.
      </p>
      <section className="card">
        <UserForm
          id={account.id}
          isSelf={account.id === profile.id}
          initial={{
            email: account.email,
            username: account.username,
            firstName: account.firstName,
            lastName: account.lastName,
            role: account.role,
            isActive: account.isActive,
          }}
        />
      </section>
    </>
  );
}

/** Página para editar una cuenta existente. */
export default function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="stack-loose">
      <PageHeader title="Editar cuenta" />
      <Suspense fallback={<LoadingBlock />}>
        <EditUserContent params={params} />
      </Suspense>
    </div>
  );
}
