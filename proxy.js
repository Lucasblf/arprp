// PORTEIRO: roda antes de qualquer página do /admin e do envio de fotos.
// Sem crachá válido, manda para a tela de login (ou responde "não autorizado" no envio de fotos).
// A conferência completa (usuário ainda existe no banco) é feita de novo em lib/auth.js.
import { NextResponse } from "next/server";
import { COOKIE, lerCracha } from "@/lib/sessao";

export async function proxy(request) {
  const { pathname } = request.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();

  const logado = await lerCracha(request.cookies.get(COOKIE)?.value);
  if (logado) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ erro: "Faça login no painel." }, { status: 401 });
  }
  return NextResponse.redirect(new URL("/admin/login", request.url));
}

export const config = { matcher: ["/admin", "/admin/:path*", "/api/upload"] };
