import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { isRole, RoleLabels, Roles } from "@/modules/auth/domain/role";
import { ForbiddenError } from "@/modules/shared/domain/errors";
import { deactivateUserAction } from "@/ui/actions/user-actions";
import { ConfirmAction } from "@/ui/components/confirm-action";
import { ForbiddenNotice } from "@/ui/components/forbidden-notice";
import { LoadingBlock } from "@/ui/components/loading-block";
import { Notice } from "@/ui/components/notice";
import { PageHeader } from "@/ui/components/page-header";
import { Pagination } from "@/ui/components/pagination";
import { SearchBar } from "@/ui/components/search-bar";
import { StatusBadge } from "@/ui/components/status-badge";
import { runQuery } from "@/ui/lib/error-routing";
import { formatDateTime } from "@/ui/lib/format";
import { type RawSearchParams, readPage, readParam } from "@/ui/lib/search-params";
import { getContainer, getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Usuarios" };

const NOTICES: Record<string, string> = {
  created: "Creamos la cuenta. La persona ya puede iniciar sesión con la contraseña inicial.",
  updated: "Guardamos los cambios de la cuenta.",
  deactivated: "Desactivamos la cuenta. La persona ya no podrá iniciar sesión.",
};

async function UsersContent({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const profile = await runQuery(getCurrentProfile);
  const permissions = profile.permissions.users;
  if (!permissions.read) {
    return <ForbiddenNotice />;
  }
  const search = readParam(params, "search");
  const roleParam = readParam(params, "role");
  const role = isRole(roleParam) ? roleParam : undefined;
  const page = readPage(params);
  const container = await getContainer();
  let result;
  try {
    result = await runQuery(() => container.users.list.execute({ search, role, page }));
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return <ForbiddenNotice />;
    }
    throw error;
  }
  const notice = NOTICES[readParam(params, "notice")];
  return (
    <div className="stack-loose">
      <PageHeader
        title="Usuarios"
        description="Administra las cuentas y los roles del equipo."
        action={
          permissions.create ? (
            <Link href="/users/new" className="button button-primary">
              Nueva cuenta
            </Link>
          ) : undefined
        }
      />
      {notice ? <Notice tone="success">{notice}</Notice> : null}
      <SearchBar action="/users" search={search} placeholder="Nombre, correo o usuario">
        <div className="field">
          <label htmlFor="role" className="field-label">
            Rol
          </label>
          <select id="role" name="role" defaultValue={role ?? ""} className="input">
            <option value="">Todos</option>
            {Roles.map((item) => (
              <option key={item} value={item}>
                {RoleLabels[item]}
              </option>
            ))}
          </select>
        </div>
      </SearchBar>
      {result.items.length === 0 ? (
        <div className="card empty-state">
          <p className="title-card">No hay cuentas para mostrar</p>
          <p className="muted">Prueba con otra búsqueda o quita los filtros.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <caption className="visually-hidden">Listado de cuentas</caption>
            <thead>
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col">Correo electrónico</th>
                <th scope="col">Rol</th>
                <th scope="col">Estado</th>
                <th scope="col">Último ingreso</th>
                <th scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {result.items.map((account) => {
                const isSelf = account.id === profile.id;
                return (
                  <tr key={account.id}>
                    <th scope="row">
                      <span>{account.fullName || account.username}</span>
                      <span className="cell-meta">{account.username}</span>
                    </th>
                    <td>{account.email}</td>
                    <td>
                      <span className="badge badge-info">{account.roleLabel}</span>
                    </td>
                    <td>
                      <StatusBadge active={account.isActive} activeLabel="Activa" inactiveLabel="Inactiva" />
                    </td>
                    <td>{formatDateTime(account.lastLogin, "Nunca")}</td>
                    <td>
                      <div className="row-actions">
                        {permissions.update ? (
                          <Link href={`/users/${account.id}/edit`} className="button button-secondary button-compact">
                            Editar<span className="visually-hidden"> {account.email}</span>
                          </Link>
                        ) : null}
                        {permissions.delete && account.isActive && !isSelf ? (
                          <ConfirmAction
                            triggerLabel="Desactivar"
                            title={`¿Desactivar la cuenta de ${account.fullName || account.email}?`}
                            description="La persona no podrá iniciar sesión. Su historial se conserva y puedes activarla de nuevo desde «Editar»."
                            confirmLabel="Desactivar cuenta"
                            pendingLabel="Desactivando…"
                            action={deactivateUserAction.bind(null, account.id)}
                          />
                        ) : null}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <Pagination
        path="/users"
        page={result.page}
        totalPages={result.totalPages}
        total={result.total}
        params={{ search, role }}
      />
    </div>
  );
}

/** Listado de cuentas con búsqueda y filtro por rol. */
export default function UsersPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <Suspense fallback={<LoadingBlock />}>
      <UsersContent searchParams={searchParams} />
    </Suspense>
  );
}
