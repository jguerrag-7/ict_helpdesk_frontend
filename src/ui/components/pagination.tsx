import Link from "next/link";
import { buildHref } from "@/ui/lib/search-params";

/** Navegación entre páginas de un listado. */
export function Pagination({
  path,
  page,
  totalPages,
  total,
  params,
}: {
  path: string;
  page: number;
  totalPages: number;
  total: number;
  params: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) {
    return <p className="pagination-summary">{total === 1 ? "1 resultado" : `${total} resultados`}</p>;
  }
  return (
    <nav className="pagination" aria-label="Paginación">
      <p className="pagination-summary">
        Página {page} de {totalPages} · {total} resultados
      </p>
      <div className="pagination-links">
        {page > 1 ? (
          <Link className="button button-secondary" href={buildHref(path, { ...params, page: page - 1 })}>
            Anterior
          </Link>
        ) : null}
        {page < totalPages ? (
          <Link className="button button-secondary" href={buildHref(path, { ...params, page: page + 1 })}>
            Siguiente
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
