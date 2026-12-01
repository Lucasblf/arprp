// Porteiro: roda antes de qualquer página do /admin.
// Por enquanto bloqueia o painel na Vercel (veja lib/auth.js); no passo 6 vai conferir o login.
import { NextResponse } from "next/server";

export function proxy() {
  if (process.env.VERCEL) {
    return new NextResponse("Página não encontrada", { status: 404 });
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin", "/admin/:path*", "/api/upload"] };
