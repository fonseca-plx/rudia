'use server';

import {
    EXPIRACAO_ACCESS_TOKEN,
    EXPIRACAO_REFRESH_TOKEN,
    NOME_ACCESS_TOKEN_COOKIE,
    NOME_REFRESH_TOKEN_COOKIE,
} from '../apiConfig';
import {
    TipoTokenAutenticacao,
    TokensAutenticacao,
} from '@/types/autenticacao';
import { cookies } from 'next/headers';

export async function guardarTokens(tokens: TokensAutenticacao): Promise<void> {
    const cookie = await cookies();

    cookie.set(NOME_ACCESS_TOKEN_COOKIE, tokens.access, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        expires: EXPIRACAO_ACCESS_TOKEN,
        path: '/',
        sameSite: 'lax',
    });

    cookie.set(NOME_REFRESH_TOKEN_COOKIE, tokens.refresh, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        expires: EXPIRACAO_REFRESH_TOKEN,
        path: '/',
        sameSite: 'lax',
    });
}

export async function obterHeadersAutorizacao(
    tipoToken: TipoTokenAutenticacao,
): Promise<HeadersInit> {
    const token = await obterToken(tipoToken)

    if (!token?.value) {
        return { 'Content-Type': 'application/json' };
    }

    return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.value}`,
    };
}

export async function obterToken(tipoToken: TipoTokenAutenticacao) {
    const cookie = await cookies();

    return cookie.get(
        tipoToken === 'ACCESS'
            ? NOME_ACCESS_TOKEN_COOKIE
            : NOME_REFRESH_TOKEN_COOKIE,
    );
}