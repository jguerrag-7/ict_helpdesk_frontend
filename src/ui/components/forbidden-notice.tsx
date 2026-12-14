import Link from "next/link";
import { SharedMessages } from "@/modules/shared/domain/messages";
import { Notice } from "@/ui/components/notice";

/** Aviso para las secciones a las que el rol de la persona no tiene acceso. */
export function ForbiddenNotice() {
  return (
    <div className="stack">
      <Notice tone="info">{SharedMessages.forbidden}</Notice>
      <p>
        <Link href="/dashboard" className="link">
          Volver al inicio
        </Link>
      </p>
    </div>
  );
}
