import { ENDPOINTS } from '@/api/ApiConfig';
import { fetchPadrao } from '@/api/UtilsApi';
import {
    CriarViagemRequestDTO,
    ViagemResponseSchema,
    ViagemDetalheResponseSchema,
    ListaViagensRudieroSchema,
} from '@/schemas/viagem.schema';

export const criarViagem = (data: CriarViagemRequestDTO) => {
    return fetchPadrao({
        resource: ENDPOINTS.VIAGEM,
        authorization: true,
        options: {
            method: 'POST',
            body: JSON.stringify(data),
        },
        zodSchema: ViagemResponseSchema,
    });
};

export const obterViagemPorId = (id: number) => {
    return fetchPadrao({
        resource: `${ENDPOINTS.VIAGEM}${id}`,
        authorization: true,
        options: {
            method: 'GET',
        },
        zodSchema: ViagemDetalheResponseSchema,
    });
};

export const obterViagensRudiero = (id: number) => {
    return fetchPadrao({
        resource: `/usuarios/rudieros/${id}/viagens/`,
        authorization: true,
        options: {
            method: 'GET',
        },
        zodSchema: ListaViagensRudieroSchema,
    });
};
