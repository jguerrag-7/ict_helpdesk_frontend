/** Píldora de estado que siempre muestra texto además del color. */
export function StatusBadge({ active, activeLabel, inactiveLabel }: { active: boolean; activeLabel: string; inactiveLabel: string }) {
  return <span className={`badge ${active ? "badge-success" : "badge-muted"}`}>{active ? activeLabel : inactiveLabel}</span>;
}
