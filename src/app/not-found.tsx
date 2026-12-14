import Link from "next/link";
import { SharedMessages } from "@/modules/shared/domain/messages";

/** Página que se muestra cuando la dirección no existe. */
export default function NotFound() {
  return (
    <main id="main-content" className="status-page">
      <div className="status-card">
        <p className="eyebrow">Página no encontrada</p>
        <h1 className="title-section">No encontramos esta página</h1>
        <p className="lead">{SharedMessages.notFound}</p>
        <Link href="/dashboard" className="button button-primary">
          Ir al inicio
        </Link>
      </div>
    </main>
  );
}
