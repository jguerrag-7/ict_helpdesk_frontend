"use client";

import { useActionState, useId, useRef } from "react";
import { type FormState, initialFormState } from "@/ui/lib/form-state";
import { SubmitButton } from "@/ui/components/submit-button";

/** Botón que pide confirmación en un diálogo antes de ejecutar una acción irreversible. */
export function ConfirmAction({
  triggerLabel,
  title,
  description,
  confirmLabel,
  pendingLabel,
  action,
}: {
  triggerLabel: string;
  title: string;
  description: string;
  confirmLabel: string;
  pendingLabel: string;
  action: (previous: FormState) => Promise<FormState>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [state, formAction] = useActionState(action, initialFormState);
  const titleId = useId();
  return (
    <>
      <button type="button" className="button button-ghost-danger" onClick={() => dialogRef.current?.showModal()}>
        {triggerLabel}
      </button>
      <dialog ref={dialogRef} className="dialog" aria-labelledby={titleId}>
        <h2 id={titleId} className="dialog-title">
          {title}
        </h2>
        <p>{description}</p>
        {state.status === "error" ? (
          <p className="field-error" role="alert">
            {state.message}
          </p>
        ) : null}
        <form action={formAction} className="dialog-actions">
          <button type="button" className="button button-secondary" onClick={() => dialogRef.current?.close()}>
            Cancelar
          </button>
          <SubmitButton label={confirmLabel} pendingLabel={pendingLabel} variant="danger" />
        </form>
      </dialog>
    </>
  );
}
