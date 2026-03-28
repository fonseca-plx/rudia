// URL BASE DA API
export const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

// ENDPOINTS
export const ENDPOINTS_AUTENTICACAO = {
    LOGIN: '/usuarios/auth/login/',
    REGISTRO_RUDIERO: '/usuarios/rudieros/registro/',
    REGISTRO_PARCEIRO: '/usuarios/parceiros/registro/',
    REGISTRO_MODERADOR: '/usuarios/moderadores/registro/',
    REGISTRO_ADMINISTRADOR: '/usuarios/administradores/registro/',
    LOGOUT: '/usuarios/auth/logout/',
    REFRESH: '/usuarios/auth/refresh/',
    ME: '/usuarios/auth/me',
} as const;

export const ENDPOINTS_CIDADES_ESTADOS = {
    CIDADES: '/localizacao/cidades',
    ESTADOS: '/localizacao/estados',
} as const;

export const ENDPOINTS_SERVICOS = {
    SERVICO_ID: '/servicos',
    SERVICOS_CATEGORIA: '/servicos/categoria',
    CATEGORIAS_SERVICOS: '/servicos/categorias',
} as const;

export const ENDPOINTS_VIAGENS = {
    VIAGENS: '/viagens/',
} as const;

// LOCAL STORAGE KEYS
export const LOCAL_STORAGE_TOKEN_ACCESS = 'rudia_token_access';
export const LOCAL_STORAGE_TOKEN_REFRESH = 'rudia_token_refresh';

// COOKIES DO USUARIO
export const NOME_COOKIE_USUARIO = 'rudia_usuario';
