import { ENDPOINTS } from '@/api/ApiConfig';
import { fetchPadrao } from '@/api/UtilsApi';
import { Paginator } from '@/contexts/ContextoViagemPersonalizada/types';
import { CategoriaTypeDTO } from '@/schemas/categoria-tag.schema';
import {
    ServicoCompletoSchema,
    ServicosCategoriaResponseSchema,
} from '@/schemas/servico.schema';

export const obterServicoPorId = async (id: number) => {
    return await fetchPadrao({
        resource: `${ENDPOINTS.SERVICO_POR_ID}${id}`,
        authorization: false,
        options: {
            method: 'GET',
        },
        zodSchema: ServicoCompletoSchema,
    });
};

export interface FiltrosServico {
    categoria: CategoriaTypeDTO | number;
    destino: number;
    viajantes: number;
    search: string | null;
    ordenacao: string | null;
    paginacao: Paginator;
}

export const obterServicosPorCategoria = async (filtros: FiltrosServico) => {
    const { categoria, destino, viajantes, search, ordenacao, paginacao } =
        filtros;

    return await fetchPadrao({
        resource: `${ENDPOINTS.SERVICOS_POR_CATEGORIA}${categoria}?destino=${destino}&search=${search}&ordenacao=${ordenacao}&size=${paginacao.size}&page=${paginacao.page}`,
        authorization: false,
        options: {
            method: 'GET',
        },
        zodSchema: ServicosCategoriaResponseSchema,
    });
};
