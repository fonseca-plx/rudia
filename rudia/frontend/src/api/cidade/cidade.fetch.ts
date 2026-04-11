import { ENDPOINTS } from '@/api/apiConfig';
import { fetchPadrao } from '@/api/utilsApi';
import { Cidade, CidadesEstadosResponse } from './types';

export const obterCidades = async () => {
    return await fetchPadrao<CidadesEstadosResponse<Cidade[]>>(
        ENDPOINTS.CIDADES,
        false,
        {
            method: 'GET',
        },
    );
};
