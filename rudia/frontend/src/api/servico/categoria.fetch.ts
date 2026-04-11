import { ENDPOINTS } from '@/api/apiConfig';
import { fetchPadrao } from '@/api/utilsApi';
import { CategoriasServicoResponse } from './types';

export const obterCategoriasServico = async () => {
    return await fetchPadrao<CategoriasServicoResponse>(
        ENDPOINTS.CATEGORIAS_SERVICO,
        false,
        {
            method: 'GET',
        },
    );
};
