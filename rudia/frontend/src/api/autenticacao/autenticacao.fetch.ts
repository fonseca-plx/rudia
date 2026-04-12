import {
    ENDPOINTS,
    ACCESS_TOKEN,
    REFRESH_TOKEN,
    USER_ID,
} from '@/api/ApiConfig';
import { fetchPadrao, obterTokens } from '@/api/UtilsApi';
import {
    LoginRequestDTO,
    LoginResponseSchema,
    RefreshResponseSchema,
    UsuarioSchema,
} from '@/schemas/autenticacao.schema';

export const login = async (data: LoginRequestDTO) => {
    const response = await fetchPadrao({
        resource: ENDPOINTS.LOGIN,
        authorization: false,
        options: {
            method: 'POST',
            body: JSON.stringify(data),
        },
        zodSchema: LoginResponseSchema,
    });

    guardarTokens({
        access: response.access,
        refresh: response.refresh,
        usuarioId: response.user.id,
    });

    return response.user;
};

export const logout = async () => {
    await fetchPadrao({
        resource: ENDPOINTS.LOGOUT,
        authorization: true,
        options: {
            method: 'POST',
            body: JSON.stringify({
                refresh: obterTokens('REFRESH'),
            }),
        },
    });

    removerTokens();
};

export const refreshToken = async () => {
    const response = await fetchPadrao({
        resource: ENDPOINTS.REFRESH,
        authorization: true,
        options: {
            method: 'GET',
            body: JSON.stringify({
                refresh: obterTokens('REFRESH'),
            }),
        },
        zodSchema: RefreshResponseSchema,
    });

    guardarTokens({
        access: response.access,
        refresh: response.refresh,
    });
};

export const obterUsuarioAtual = () => {
    return fetchPadrao({
        resource: ENDPOINTS.ME,
        authorization: true,
        options: {
            method: 'GET',
        },
        zodSchema: UsuarioSchema,
    });
};

// Função auxiliar para guardar os tokens e o ID do usuário logado em LocalStorage
interface TokensAutenticacao {
    access: string;
    refresh: string;
    usuarioId?: number | string;
}

const guardarTokens = (tokens: TokensAutenticacao): void => {
    localStorage.setItem(ACCESS_TOKEN, tokens.access);
    localStorage.setItem(REFRESH_TOKEN, tokens.refresh);

    if (tokens.usuarioId)
        localStorage.setItem(USER_ID, tokens.usuarioId.toString());
};

const removerTokens = (): void => {
    localStorage.removeItem(ACCESS_TOKEN);
    localStorage.removeItem(REFRESH_TOKEN);
    localStorage.removeItem(USER_ID);
};
