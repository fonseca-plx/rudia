import { LoginDTO, RegistroDTO } from '@/lib/utils/schemas/autenticacao.schema';
import { API_BASE_URL, ENDPOINTS_AUTENTICACAO } from '../apiConfig';
import {
    DadosResposta,
    DadosRespostaFalha,
    RespostaFalhaAutenticacao,
    RespostaFalhaRegistro,
} from '@/types/autenticacao';
import { UsuarioDetalhe } from '@/types/usuario';
import { guardarTokens, obterHeadersAutorizacao, obterToken } from './cookies';

const ERRO_SERVIDOR: DadosRespostaFalha = {
    sucesso: false,
    mensagens: {
        general: [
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

        if (dados?.access && dados?.refresh) {
            guardarTokens({
                access: dados.access,
                refresh: dados.refresh,
            });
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
        body: JSON.stringify(data),
    });
};

export const validarAutenticacao = async (): Promise<DadosResposta> => {
    const headers = await obterHeadersAutorizacao('ACCESS');

    return processarDados(`${API_BASE_URL}${ENDPOINTS_AUTENTICACAO.ME}`, {
        method: 'GET',
        headers: headers,
    });
};

export const refreshToken = async (): Promise<DadosResposta> => {
    const headers = await obterHeadersAutorizacao('REFRESH');

    return processarDados(`${API_BASE_URL}${ENDPOINTS_AUTENTICACAO.REFRESH}`, {
        method: 'GET',
        headers: headers,
    });
};

export const logoutUsuario = async (): Promise<DadosResposta> => {
    const headers = await obterHeadersAutorizacao('ACCESS');
    const tokenRefresh = await obterToken('REFRESH');

    const body = {
        refresh: tokenRefresh?.value,
    };

    return processarDados(`${ENDPOINTS_AUTENTICACAO.LOGOUT}`, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(body),
    });
};

export function normalizarErroAPI(
    data: RespostaFalhaAutenticacao | RespostaFalhaRegistro,
): DadosRespostaFalha {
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
            mensagens: { general: [message] },
        };
    }

    if ('error' in data && typeof data.error === 'string') {
        return {
            sucesso: false,
            mensagens: { general: [data.error] },
        };
    }

    return ERRO_SERVIDOR;
}
