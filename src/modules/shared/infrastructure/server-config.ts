/** Configuración del servidor de la aplicación leída desde las variables de entorno. */
export const ServerConfig = {
  apiBaseUrl: (process.env.API_BASE_URL ?? "http://localhost:8000").replace(/\/+$/, ""),
  secureCookies: process.env.SESSION_COOKIE_SECURE === "true",
  requestTimeoutMs: Number(process.env.API_TIMEOUT_MS ?? 10000),
} as const;
