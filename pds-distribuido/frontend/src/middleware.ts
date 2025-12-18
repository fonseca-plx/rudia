import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { NOME_COOKIE_USUARIO } from "./api/apiConfig";

export function middleware(request: NextRequest) {
  // const cookie = request.cookies.get(NOME_COOKIE_USUARIO)?.value;

  // const estaLogado = Boolean(cookie);

  // const rotasPublicas = ["/", "/login", "/cadastro"];

  // const pathname = request.nextUrl.pathname;
  // const ehRotaPublica = rotasPublicas.includes(pathname);

  // // 1) Tentou acessar rota privada sem estar logado → vai para /login
  // if (!ehRotaPublica && !estaLogado) {
  //   return NextResponse.redirect(new URL("/login", request.url));
  // }

  // // 2) Tentou acessar /login ou /cadastro estando logado → vai para /
  // if (estaLogado && (pathname === "/login" || pathname === "/cadastro")) {
  //   return NextResponse.redirect(new URL("/", request.url));
  // }

  return NextResponse.next();
}

export const config = {
   matcher: [
      '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
};
