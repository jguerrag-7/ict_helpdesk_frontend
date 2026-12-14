import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LoadingBlock } from "@/ui/components/loading-block";
import { MenuIcon } from "@/ui/components/menu-icon";
import { runQuery } from "@/ui/lib/error-routing";
import { getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Inicio" };

async function DashboardContent() {
  const profile = await runQuery(getCurrentProfile);
  const shortcuts = profile.menu.filter((entry) => entry.key !== "dashboard");
  return (
    <>
      <section className="welcome-block">
        <div>
          <p className="eyebrow eyebrow-light">{profile.roleLabel}</p>
          <h1 className="title-section">Hola, {profile.displayName}</h1>
          <p>Este es el resumen de tu cuenta en la Mesa de Ayuda. Elige a dónde quieres ir.</p>
        </div>
        <div className="hero-squares" aria-hidden="true">
          <span className="hero-square hero-square-light" />
          <span className="hero-square hero-square-strong" />
        </div>
      </section>
      <section aria-labelledby="shortcuts-title" className="stack">
        <h2 id="shortcuts-title" className="title-card">
          Accesos rápidos
        </h2>
        <ul className="card-grid">
          {shortcuts.map((entry) => (
            <li key={`${entry.key}-${entry.path}`}>
              <Link href={entry.path} className="card card-link">
                <span className="card-icon">
                  <MenuIcon name={entry.icon} size={24} />
                </span>
                <span className="title-card">{entry.label}</span>
                <span className="muted">{entry.description}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/account/password" className="card card-link">
              <span className="card-icon">
                <MenuIcon name="key" size={24} />
              </span>
              <span className="title-card">Cambiar contraseña</span>
              <span className="muted">Actualiza la contraseña con la que inicias sesión.</span>
            </Link>
          </li>
        </ul>
      </section>
      <section aria-labelledby="account-title" className="card stack-tight">
        <h2 id="account-title" className="title-card">
          Tu cuenta
        </h2>
        <dl className="details">
          <div>
            <dt>Correo electrónico</dt>
            <dd>{profile.email}</dd>
          </div>
          <div>
            <dt>Nombre de usuario</dt>
            <dd>{profile.username}</dd>
          </div>
          <div>
            <dt>Rol</dt>
            <dd>{profile.roleLabel}</dd>
          </div>
        </dl>
      </section>
    </>
  );
}

/** Página de inicio con el resumen de la cuenta y los accesos rápidos. */
export default function DashboardPage() {
  return (
    <div className="stack-loose">
      <Suspense fallback={<LoadingBlock />}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}
