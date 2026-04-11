import { LoginDTO, RegistroRudieroDTO } from '@/schemas/autenticacao.schema';
import {
    ENDPOINTS,
    ACCESS_TOKEN,
    REFRESH_TOKEN,
    USER_ID,
} from '@/api/apiConfig';
import { fetchPadrao, obterTokens } from '@/api/utilsApi';
import {
    TokensAutenticacao,
    RespostaAutenticacao,
    RespostaRegistro,
    UsuarioDetalhe,
    Usuario,
    Rudiero,
} from './types';

// Fecth de Login para todos os usuários
export const login = async (dados: LoginDTO) => {
    const resposta = await fetchPadrao<RespostaAutenticacao<UsuarioDetalhe>>(
        ENDPOINTS.LOGIN,
        false,
        {
            method: 'POST',
            body: JSON.stringify(dados),
        },
    );

    guardarTokens({
        access: resposta.access ?? '',
        refresh: resposta.refresh ?? '',
        usuarioId: resposta.user?.id ?? '',
    });

    return resposta;
};

// Logout de usuário da aplicação
export const logout = async () => {
    return await fetchPadrao<RespostaAutenticacao>(ENDPOINTS.LOGOUT, true, {
        method: 'POST',
        body: JSON.stringify({
            refresh: obterTokens('REFRESH'),
        }),
    });
};

// Atualizar o token JWT
export const refreshToken = async () => {
    return await fetchPadrao<RespostaAutenticacao>(ENDPOINTS.REFRESH, true, {
        method: 'GET',
        body: JSON.stringify({
            refresh: obterTokens('REFRESH'),
        }),
    });
};

// Validar a autenticação do usuário atual
export const obterUsuarioAtual = async () => {
    return await fetchPadrao<RespostaAutenticacao<Usuario>>(
        ENDPOINTS.ME,
        true,
        {
            method: 'GET',
        },
    );
};

// Cadastro de Rudiero na aplicação
export const registroRudiero = async (data: RegistroRudieroDTO) => {
    return await fetchPadrao<RespostaRegistro<Rudiero>>(
        ENDPOINTS.REGISTRO_RUDIERO,
        false,
        {
            method: 'POST',
            body: JSON.stringify(data),
        },
    );
};

// Função auxiliar para guardar os tokens e o ID do usuário logado em LocalStorage
const guardarTokens = (tokens: TokensAutenticacao): void => {
    localStorage.setItem(ACCESS_TOKEN, tokens.access);
    localStorage.setItem(REFRESH_TOKEN, tokens.refresh);
    localStorage.setItem(USER_ID, tokens.usuarioId.toString());
};
