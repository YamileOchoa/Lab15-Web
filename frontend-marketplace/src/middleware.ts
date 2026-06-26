import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Rutas protegidas por rol
const ADMIN_ROUTES = ["/admin"];
const AUTH_ROUTES = ["/login", "/register"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Obtener auth desde cookies (si existiera) — en este proyecto usamos localStorage
  // El middleware de Next.js no puede leer localStorage directamente
  // La protección real se hace en el componente con useAuth()
  // Este middleware solo hace redirecciones básicas de estructura

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
