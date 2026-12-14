import type { Metadata } from "next";
import { Suspense } from "react";
import { Brand } from "@/modules/brand/domain/brand";
import { BrandLogo } from "@/ui/components/brand-logo";
import { LoadingBlock } from "@/ui/components/loading-block";
import { LoginForm } from "@/ui/components/login-form";
import { Notice } from "@/ui/components/notice";
import { type RawSearchParams, readParam, safeNextPath } from "@/ui/lib/search-params";

export const metadata: Metadata = { title: "Iniciar sesión" };

const NOTICES: Record<string, { tone: "success" | "info"; text: string }> = {
  "signed-out": { tone: "success", text: "Cerraste sesión correctamente." },
  "password-updated": { tone: "success", text: "Actualizamos tu contraseña. Inicia sesión con la nueva contraseña." },
  "session-expired": { tone: "info", text: "Tu sesión terminó. Inicia sesión de nuevo para continuar." },
};

async function LoginContent({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const notice = NOTICES[readParam(params, "notice")];
  return (
    <>
      {notice ? <Notice tone={notice.tone}>{notice.text}</Notice> : null}
      <LoginForm nextPath={safeNextPath(readParam(params, "next"))} />
    </>
  );
}

/** Pantalla para iniciar sesión en la Mesa de Ayuda. */
export default function LoginPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <div className="login-layout">
      <main id="main-content" className="login-panel">
        <BrandLogo width={260} priority />
        <div className="login-copy">
          <h1 className="title-section">Iniciar sesión</h1>
          <p className="lead">Usa el correo electrónico y la contraseña de tu cuenta de {Brand.name}.</p>
        </div>
        <Suspense fallback={<LoadingBlock label="Preparando el formulario…" />}>
          <LoginContent searchParams={searchParams} />
        </Suspense>
        <p className="muted">¿No tienes cuenta o olvidaste tu contraseña? Pídela a un supervisor de la Mesa de Ayuda.</p>
      </main>
      <aside className="login-hero" aria-hidden="true">
        <div className="hero-squares">
          <span className="hero-square hero-square-light" />
          <span className="hero-square hero-square-strong" />
        </div>
        <div className="hero-copy">
          <p className="hero-title">Estamos para ayudarte</p>
          <p className="hero-text">Gestión de soporte y solicitudes de TI en un solo lugar.</p>
        </div>
        <svg className="hero-wave" viewBox="0 0 600 220" preserveAspectRatio="none">
          <path d="M0 90 C 150 10, 300 170, 600 60 L600 220 L0 220 Z" fill="#3258A6" />
          <path d="M0 140 C 180 70, 360 200, 600 110 L600 220 L0 220 Z" fill="#79AEF2" />
          <path d="M0 180 C 200 130, 400 220, 600 160 L600 220 L0 220 Z" fill="#91C5F2" />
        </svg>
      </aside>
    </div>
  );
}
