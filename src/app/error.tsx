"use client";

import { SharedMessages } from "@/modules/shared/domain/messages";

/** Página que se muestra cuando ocurre un error inesperado. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main-content" className="status-page">
      <div className="status-card">
        <p className="eyebrow">Algo salió mal</p>
        <h1 className="title-section">No pudimos cargar esta página</h1>
        <p className="lead">{SharedMessages.unexpected}</p>
        <button type="button" className="button button-primary" onClick={reset}>
          Intentar de nuevo
        </button>
      </div>
    </main>
  );
}
