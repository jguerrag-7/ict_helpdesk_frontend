import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ForbiddenError } from "@/modules/shared/domain/errors";
import { CategoryForm } from "@/ui/components/category-form";
import { ForbiddenNotice } from "@/ui/components/forbidden-notice";
import { LoadingBlock } from "@/ui/components/loading-block";
import { PageHeader } from "@/ui/components/page-header";
import { formatDateTime } from "@/ui/lib/format";
import { runQuery } from "@/ui/lib/error-routing";
import { parseId } from "@/ui/lib/search-params";
import { getContainer, getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Editar categoría" };

async function EditCategoryContent({ params }: { params: Promise<{ id: string }> }) {
  const id = parseId((await params).id);
  if (id === null) {
    notFound();
  }
  const profile = await runQuery(getCurrentProfile);
  if (!profile.permissions.categories.update) {
    return <ForbiddenNotice />;
  }
  const container = await getContainer();
  let category;
  try {
    category = await runQuery(() => container.categories.get.execute(id));
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return <ForbiddenNotice />;
    }
    throw error;
  }
  return (
    <>
      <p className="muted">
        Creada el {formatDateTime(category.createdAt)}
        {category.createdByName ? ` por ${category.createdByName}` : ""} · Última actualización el{" "}
        {formatDateTime(category.updatedAt)}
        {category.updatedByName ? ` por ${category.updatedByName}` : ""}.
      </p>
      <section className="card">
        <CategoryForm
          id={category.id}
          initial={{ name: category.name, description: category.description, isActive: category.isActive }}
        />
      </section>
    </>
  );
}

/** Página para editar una categoría existente. */
export default function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="stack-loose">
      <PageHeader title="Editar categoría" />
      <Suspense fallback={<LoadingBlock />}>
        <EditCategoryContent params={params} />
      </Suspense>
    </div>
  );
}
