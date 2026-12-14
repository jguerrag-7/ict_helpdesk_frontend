import { CircleAlert, CircleCheck, Info } from "lucide-react";
import type { ReactNode } from "react";

const ICONS = { success: CircleCheck, error: CircleAlert, info: Info };

/** Aviso que explica qué pasó y qué sigue. */
export function Notice({ tone, children }: { tone: "success" | "error" | "info"; children: ReactNode }) {
  const Icon = ICONS[tone];
  return (
    <div className={`notice notice-${tone}`} role={tone === "error" ? "alert" : "status"}>
      <Icon size={20} strokeWidth={2} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
