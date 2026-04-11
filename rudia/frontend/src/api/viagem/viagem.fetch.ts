import { ENDPOINTS } from '@/api/apiConfig';
import { fetchPadrao } from '@/api/utilsApi';
import { ViagemDTO } from '@/schemas/viagem.schema';
import { ViagemResponse } from './types';

export async function registroViagem(data: ViagemDTO) {
    return await fetchPadrao<ViagemResponse>(ENDPOINTS.VIAGEM, true, {
        method: 'POST',
        body: JSON.stringify(data),
    });
}
