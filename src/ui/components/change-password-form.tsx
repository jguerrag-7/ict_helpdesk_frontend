"use client";

import { useActionState } from "react";
import { changePasswordAction } from "@/ui/actions/auth-actions";
import { FormField } from "@/ui/components/form-field";
import { Notice } from "@/ui/components/notice";
import { SubmitButton } from "@/ui/components/submit-button";
import { initialFormState } from "@/ui/lib/form-state";

const PASSWORD_HINT = "Usa al menos 10 caracteres. Evita contraseñas comunes, solo números o parecidas a tus datos.";

/** Formulario para cambiar la contraseña de la cuenta en sesión. */
export function ChangePasswordForm() {
  const [state, formAction] = useActionState(changePasswordAction, initialFormState);
  return (
    <form action={formAction} className="stack form-narrow" noValidate>
      {state.status === "error" && state.message ? <Notice tone="error">{state.message}</Notice> : null}
      <FormField id="current_password" label="Contraseña actual" required errors={state.fieldErrors?.current_password}>
        {(describedBy, invalid) => (
          <input
            id="current_password"
            name="current_password"
            type="password"
            autoComplete="current-password"
            className="input"
            required
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </FormField>
      <FormField
        id="new_password"
        label="Nueva contraseña"
        required
        hint={PASSWORD_HINT}
        errors={state.fieldErrors?.new_password}
      >
        {(describedBy, invalid) => (
          <input
            id="new_password"
            name="new_password"
            type="password"
            autoComplete="new-password"
            className="input"
            required
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </FormField>
      <FormField id="confirmation" label="Confirma la nueva contraseña" required errors={state.fieldErrors?.confirmation}>
        {(describedBy, invalid) => (
          <input
            id="confirmation"
            name="confirmation"
            type="password"
            autoComplete="new-password"
            className="input"
            required
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </FormField>
      <p className="muted">Al guardar, cerraremos tu sesión en todos tus dispositivos y volverás a iniciar sesión.</p>
      <div>
        <SubmitButton label="Cambiar contraseña" pendingLabel="Guardando…" />
      </div>
    </form>
  );
}
