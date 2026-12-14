/** Marcador que se muestra mientras llegan los datos. */
export function LoadingBlock({ label = "Cargando información…" }: { label?: string }) {
  return (
    <div className="loading-block" role="status" aria-live="polite">
      <span className="loading-dot" aria-hidden="true" />
      {label}
    </div>
  );
}
