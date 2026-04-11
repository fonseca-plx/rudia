import { ENDPOINTS } from '@/api/apiConfig';
import { fetchPadrao } from '@/api/utilsApi';
import { PropostaServicoDTO } from '@/schemas/proposta-servico.schema';
import {
    FiltrosServico,
    ServicoCompleto,
    ServicosCategoriaResponse,
} from './types';

export const obterServicoPorId = async (id: number) => {
    return await fetchPadrao<ServicoCompleto>(
        `${ENDPOINTS.SERVICO_POR_ID}/${id}`,
        false,
        {
            method: 'GET',
        },
    );
};

export const obterServicosPorCategoria = async ({
    ...filtros
}: FiltrosServico) => {
    return await fetchPadrao<ServicosCategoriaResponse>(
        `${ENDPOINTS.SERVICOS_POR_CATEGORIA}/${filtros.categoria}?destino=${filtros.destino}`,
        false,
        { method: 'GET' },
    );
};

export const registroPropostaServico = async (data: PropostaServicoDTO) => {
    return await fetchPadrao<ServicoCompleto>(
        ENDPOINTS.REGISTRO_PROPOSTA_SERVICO,
        true,
        {
            method: 'POST',
            body: JSON.stringify(data),
        },
    );
};
