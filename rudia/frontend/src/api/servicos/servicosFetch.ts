import { ServicoCompleto, ServicosCard } from '@/types/servico';
import { API_BASE_URL, ENDPOINTS_SERVICOS } from '../apiConfig';

export const obterServicosPorCategoria = async (
    categoria: number | null,
    destino: number | null,
    viajantes: number | null,
): Promise<ServicosCard[]> => {
    // Problemas com viajantes não retornando resultados corretos na API - &viajantes=${viajantes}
    const resposta = await fetch(
        `${API_BASE_URL}${ENDPOINTS_SERVICOS.SERVICOS_CATEGORIA}/${categoria}?destino=${destino}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        },
    );
    if (!resposta.ok) {
        throw new Error('Erro ao obter serviços por categoria');
    }
    const dados = await resposta.json();
    return dados.servicos as ServicosCard[];
};

export const obterServicoPorId = async (
    id: number,
): Promise<ServicoCompleto> => {
    const resposta = await fetch(
        `${API_BASE_URL}${ENDPOINTS_SERVICOS.SERVICO_ID}/${id}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        },
    );

    if (!resposta.ok) {
        throw new Error('Erro ao obter serviço por ID');
    }

    const dados = await resposta.json();
    return dados as ServicoCompleto;
};
