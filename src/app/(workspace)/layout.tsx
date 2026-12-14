import Link from "next/link";
import { type ReactNode, Suspense } from "react";
import { signOutAction } from "@/ui/actions/auth-actions";
import { BrandLogo } from "@/ui/components/brand-logo";
import { MenuIcon } from "@/ui/components/menu-icon";
import { SideNav } from "@/ui/components/side-nav";
import { runQuery } from "@/ui/lib/error-routing";
import { getCurrentProfile } from "@/ui/session/server-session";

async function AccountArea() {
  const profile = await runQuery(getCurrentProfile);
  return (
    <div className="account-area">
      <div className="account-identity">
        <span className="account-name">{profile.fullName || profile.displayName}</span>
        <span className="account-role">{profile.roleLabel}</span>
      </div>
      <Link href="/account/password" className="button button-secondary button-compact">
        <MenuIcon name="key" size={18} />
        <span>Cambiar contraseña</span>
      </Link>
      <form action={signOutAction}>
        <button type="submit" className="button button-secondary button-compact">
          Cerrar sesión
        </button>
      </form>
    </div>
  );
}

async function Navigation() {
  const profile = await runQuery(getCurrentProfile);
  return <SideNav items={profile.menu} />;
}

/** Estructura de las páginas que requieren una sesión iniciada. */
export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="workspace">
      <header className="top-bar">
        <Link href="/dashboard" className="top-bar-brand" aria-label="Ir al inicio">
          <BrandLogo width={200} priority />
        </Link>
        <Suspense fallback={<div className="account-area" aria-hidden="true" />}>
          <AccountArea />
        </Suspense>
      </header>
      <nav className="side-nav" aria-label="Menú principal">
        <Suspense fallback={null}>
          <Navigation />
        </Suspense>
      </nav>
      <main id="main-content" className="workspace-content">
        {children}
      </main>
    </div>
  );
}
