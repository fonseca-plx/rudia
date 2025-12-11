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

// LOCAL STORAGE KEYS
export const LOCAL_STORAGE_TOKEN_ACCESS = 'rudia_token_access';
export const LOCAL_STORAGE_TOKEN_REFRESH = 'rudia_token_refresh';

// COOKIES DO USUARIO
export const NOME_COOKIE_USUARIO = 'rudia_usuario';
