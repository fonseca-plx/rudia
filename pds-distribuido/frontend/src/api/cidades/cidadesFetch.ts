import { RespostaCidades } from "@/types/cidadeEstado";
import { API_BASE_URL, ENDPOINTS_CIDADES_ESTADOS } from "../apiConfig";

export const obterCidades = async (): Promise<RespostaCidades> => {
    const resposta = await fetch(API_BASE_URL + ENDPOINTS_CIDADES_ESTADOS.CIDADES, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        }
    })

    if (!resposta.ok) {
        throw new Error('Erro ao obter cidades');
    }

    const dados: RespostaCidades = await resposta.json();
    return dados;
}