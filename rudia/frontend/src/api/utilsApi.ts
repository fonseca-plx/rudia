import { ACCESS_TOKEN, REFRESH_TOKEN, URL_BASE_API } from './apiConfig';

// Fetch de API padrão
export const fetchPadrao = async <T>(
    resource: string,
    authorization: boolean,
    options?: RequestInit,
): Promise<T> => {
    const resposta = await fetch(`${URL_BASE_API}${resource}`, {
        ...options,
        headers: obterHeaders(authorization, options),
    });

    const json = resposta.json();

    if (!resposta.ok) {
        // DEBUG
        console.error(json);
        throw new Error('Ocorreu um erro na requisição!');
    }

    return json;
};

// Obter os tokens de acesso e refresh
export const obterTokens = (type: 'ACCESS' | 'REFRESH') => {
    return localStorage.getItem(
        type === 'ACCESS' ? ACCESS_TOKEN : REFRESH_TOKEN,
    );
};

export const obterHeaders = (authorization: boolean, options?: RequestInit) => {
    const token = obterTokens('ACCESS');

    const headers = new Headers({
        'Content-Type': 'application/json',
        ...options?.headers,
    });

    if (authorization) {
        headers.set('Authorization', token ? `Bearer ${token}` : '');
    }

    return headers;
};
