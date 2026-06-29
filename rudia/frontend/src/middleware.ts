import { NextRequest, NextResponse } from 'next/server';
import { obterCookieSessao, sessaoEstaAtiva } from './api/autenticacao/utils';

// Rotas da Aplicação
const RESERVED_ROUTES = [
    'login',
    'cadastro',
    'viagem-personalizada',
    'proposta-de-servico',
];

const AUTH_ROUTES = ['/login', '/cadastro'];
const RUDIERO_ROUTES = ['/viagem-personalizada'];
const PARCEIRO_ROUTES = ['/proposta-de-servico'];

// const PUBLIC_ROUTES = ['/', '/login', '/cadastro'];
const PRIVATE_ROUTES = ['/viagem-personalizada', '/proposta-de-servico'];

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const sessionCookie = obterCookieSessao(request);
    const sessaoAtiva = sessaoEstaAtiva(request);

    const urlPerfil = new URL(`/${sessionCookie?.username ?? ''}`, request.url);
    const urlHomePage = new URL(`/`, request.url);

    // Validar se é uma rota de perfil
    const segments = pathname.split('/').filter(Boolean);
    const requestedUsername = segments[0];
    const ehPerfilRoute =
        segments.length === 1 && !RESERVED_ROUTES.includes(segments[0]);

    // Usuário não deve acessar as rotas de autenticação logado
    if (AUTH_ROUTES.includes(pathname) && sessaoAtiva)
        return NextResponse.redirect(urlPerfil);

    // Usuário não deve acessar as rotas privadas deslogado
    if ((PRIVATE_ROUTES.includes(pathname) || ehPerfilRoute) && !sessaoAtiva) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
    }

    // Usuários Rudieros devem acessar apenas as rotas do seu tipo ou privadas gerais como perfil
    if (RUDIERO_ROUTES.includes(pathname) && sessionCookie?.role !== 'RUDIERO')
        return NextResponse.redirect(urlHomePage);

    // Usuários Parceiros devem acessar apenas as rotas do seu tipo ou privadas gerais como perfil
    if (
        PARCEIRO_ROUTES.includes(pathname) &&
        sessionCookie?.role !== 'PARCEIRO'
    )
        return NextResponse.redirect(urlHomePage);

    // Usuários logados devem acessar apenas o seu perfil
    if (ehPerfilRoute && requestedUsername !== sessionCookie?.username)
        return NextResponse.redirect(urlPerfil);

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next|.*\\..*).*)'],
};
