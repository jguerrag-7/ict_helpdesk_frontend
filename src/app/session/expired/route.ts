import { type NextRequest, NextResponse } from "next/server";
import { SessionCookieNames } from "@/composition/session-cookies";

/** Cierra la sesión local cuando el servidor la rechaza y vuelve a la pantalla de inicio de sesión. */
export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/login?notice=session-expired", request.url));
  response.cookies.delete(SessionCookieNames.access);
  response.cookies.delete(SessionCookieNames.refresh);
  return response;
}
