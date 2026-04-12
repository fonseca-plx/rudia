import { ENDPOINTS } from '@/api/apiConfig';
import { fetchPadrao } from '@/api/utilsApi';
import { CriarViagemRequestDTO } from '@/schemas/viagem.schema';

export const criarViagem = (data: CriarViagemRequestDTO) => {
    return fetchPadrao({
        resource: ENDPOINTS.VIAGEM,
        authorization: true,
        options: {
            method: 'POST',
            body: JSON.stringify(data),
        },
        // zodSchema
    });
}
