import { 
    API_BASE_URL, 
    ENDPOINTS_AUTENTICACAO, 
    LOCAL_STORAGE_TOKEN_ACCESS, 
    LOCAL_STORAGE_TOKEN_REFRESH 
} from '../apiConfig';
import {
    DadosResposta,
    DadosRespostaFalha,
    RespostaFalhaAutenticacao,
    RespostaFalhaRegistro,
    TokensAutenticacao,
} from '@/types/autenticacao';
import { UsuarioDetalhe } from '@/types/usuario';
import { LoginDTO, RegistroDTO } from '@/lib/utils/schemas/autenticacao.schema';

const ERRO_SERVIDOR: DadosRespostaFalha = {
    sucesso: false,
    mensagens: {
        geral: [
            'Estamos enfrentando problemas com o servidor, tente novamente mais tarde.',
        ],
    },
};

const processarDados = async (
    url: string,
    options: RequestInit,
): Promise<DadosResposta> => {
    try {
        const resposta = await fetch(url, options);
        const dados = await resposta.json().catch(() => null);

        if (!resposta.ok) {
            return normalizarErroAPI(dados);
        }

        const chavesUsuario = [
            'rudiero',
            'parceiro',
            'moderador',
            'administrador',
            'user',
        ];

        const chave = chavesUsuario.find((chave) => dados[chave]);
        let usuario: UsuarioDetalhe | undefined = undefined;

        if (chave) {
            usuario = dados[chave] as UsuarioDetalhe;
        }

        if (dados?.access && dados?.refresh) {
            guardarTokens({
                access: dados.access,
                refresh: dados.refresh,
                identificador_usuario: usuario?.id!,
            });
        }

        return {
            sucesso: true,
            mensagem: dados.message,
            usuario: usuario,
        };
    } catch {
        return ERRO_SERVIDOR;
    }
};

export const autenticar = async (data: LoginDTO): Promise<DadosResposta> => {
    const endpoint = ENDPOINTS_AUTENTICACAO['LOGIN'];

    return processarDados(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
};

export const registrarRudiero = async (
    data: RegistroDTO,
): Promise<DadosResposta> => {
    const endpoint = ENDPOINTS_AUTENTICACAO['REGISTRO_RUDIERO'];

    return processarDados(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({...data, data_nascimento: "2000-01-01"}),
    });
};

export const validarAutenticacao = async (): Promise<DadosResposta> => {
    const headers = await obterHeadersAutorizacao('ACCESS');

    return processarDados(`${API_BASE_URL}${ENDPOINTS_AUTENTICACAO.ME}`, {
        method: 'GET',
        headers: headers,
        credentials: 'include',
    });
};

export const refreshToken = async (): Promise<DadosResposta> => {
    const headers = await obterHeadersAutorizacao('REFRESH');

    return processarDados(`${API_BASE_URL}${ENDPOINTS_AUTENTICACAO.REFRESH}`, {
        method: 'GET',
        headers: headers,
        credentials: 'include',
    });
};

export const logoutUsuario = async (): Promise<DadosResposta> => {
    const headers = await obterHeadersAutorizacao('ACCESS');
    const tokenRefresh = await obterToken('REFRESH');

    const body = {
        refresh: tokenRefresh,
    };

    return processarDados(`${API_BASE_URL}${ENDPOINTS_AUTENTICACAO.LOGOUT}`, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(body),
    });
};

// FUNÇÕES AUXILIARES PARA AUTENTICAÇÃO
const normalizarErroAPI = (
    data: RespostaFalhaAutenticacao | RespostaFalhaRegistro,
): DadosRespostaFalha => {
    if (
        typeof data === 'object' &&
        data !== null &&
        !('detail' in data) &&
        !('error' in data)
    ) {
        const normalizado: Record<string, string[]> = {};

        Object.entries(data).forEach(([key, value]) => {
            normalizado[key] = Array.isArray(value)
                ? value.map(String)
                : [String(value)];
        });

        if (Object.keys(normalizado).length > 0) {
            return {
                sucesso: false,
                mensagens: normalizado,
            };
        }
    }

    if ('detail' in data && typeof data.detail === 'string') {
        const message = data.detail;
        return {
            sucesso: false,
            mensagens: { geral: [message] },
        };
    }

    if ('error' in data && typeof data.error === 'string') {
        return {
            sucesso: false,
            mensagens: { geral: [data.error] },
        };
    }

    return ERRO_SERVIDOR;
}

const guardarTokens = (tokens: TokensAutenticacao): void => {
    localStorage.setItem('access', tokens.access);
    localStorage.setItem('refresh', tokens.refresh);
    localStorage.setItem('identificador_usuario', tokens.identificador_usuario.toString());
}

export const obterToken = async (
    tipo: 'ACCESS' | 'REFRESH',
): Promise<string | null> => {
    const tokenValue = localStorage.getItem(tipo === 'ACCESS' ? LOCAL_STORAGE_TOKEN_ACCESS : LOCAL_STORAGE_TOKEN_REFRESH);
    if (tokenValue) {
        return tokenValue;
    }
    
    return null;
}

export const obterHeadersAutorizacao = async (
    tipo: 'ACCESS' | 'REFRESH',
): Promise<HeadersInit> => {
    const token = await obterToken(tipo);
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
}