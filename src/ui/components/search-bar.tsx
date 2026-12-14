import type { ReactNode } from "react";

/** Formulario de búsqueda y filtros que se envía por la dirección de la página. */
export function SearchBar({
  action,
  search,
  placeholder,
  children,
}: {
  action: string;
  search: string;
  placeholder: string;
  children?: ReactNode;
}) {
  return (
    <form action={action} method="get" className="search-bar" role="search">
      <div className="field">
        <label htmlFor="search" className="field-label">
          Buscar
        </label>
        <input id="search" name="search" type="search" defaultValue={search} placeholder={placeholder} className="input" />
      </div>
      {children}
      <button type="submit" className="button button-secondary">
        Buscar
      </button>
    </form>
  );
}
