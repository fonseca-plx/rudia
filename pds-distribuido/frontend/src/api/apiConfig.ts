// URL BASE DA API
export const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

// ENDPOINTS
export const ENDPOINTS_AUTENTICACAO = {
    LOGIN: '/auth/login',
    REGISTRO_RUDIERO: '/rudieros/registro',
    REGISTRO_PARCEIRO: '/parceiros/registro',
    REGISTRO_MODERADOR: '/moderadores/registro',
    REGISTRO_ADMINISTRADOR: '/administradores/registro',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
} as const;

// TOKENS
export const NOME_ACCESS_TOKEN_COOKIE = 'accessToken';
export const NOME_REFRESH_TOKEN_COOKIE = 'refreshToken';

export const EXPIRACAO_ACCESS_TOKEN = new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000,
);
export const EXPIRACAO_REFRESH_TOKEN = new Date(
    Date.now() + 30 * 24 * 60 * 60 * 1000,
);
