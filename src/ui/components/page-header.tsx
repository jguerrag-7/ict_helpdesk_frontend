import type { ReactNode } from "react";

/** Encabezado de una sección con su título, descripción y acción principal. */
export function PageHeader({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <header className="page-header">
      <div>
        <h1 className="title-section">{title}</h1>
        {description ? <p className="lead">{description}</p> : null}
      </div>
      {action ? <div className="page-header-action">{action}</div> : null}
    </header>
  );
}
