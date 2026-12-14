import type { ReactNode } from "react";

/** Propiedades de un campo de formulario con etiqueta visible y errores. */
interface FormFieldProps {
  readonly id: string;
  readonly label: string;
  readonly required?: boolean;
  readonly hint?: string;
  readonly errors?: string[];
  readonly children: (describedBy: string | undefined, invalid: boolean) => ReactNode;
}

/** Campo de formulario con etiqueta siempre visible, ayuda y mensajes de error. */
export function FormField({ id, label, required, hint, errors, children }: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = errors?.length ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {hint ? (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      ) : null}
      {children(describedBy, Boolean(errorId))}
      {errorId ? (
        <ul id={errorId} className="field-error">
          {errors?.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
