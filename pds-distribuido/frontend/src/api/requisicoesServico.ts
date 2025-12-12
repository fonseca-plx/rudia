import { fetchApi } from './fetchApi';

import { ProgressoRoteiro } from '@/app/roteiro/context/types';
import { formatarDataISO } from '@/lib/utils/formatacao';
import { ServicoCard, ServicoModal } from '@/types/InterfacesRequisicao';

export const fetchServicosCardGET = async (
    state: ProgressoRoteiro,
): Promise<ServicoCard[] | null> => {
    const { subEtapaAtual } = state.progresso;
    const { cidade_destino, data_partida, data_retorno, viajantes } =
        state.roteiro.etapa1;

    if (!cidade_destino || !data_partida || !data_retorno || !viajantes) {
        console.warn('Parâmetros insuficientes para buscar serviços.');
        return null;
    }

    const params = new URLSearchParams({
        cidade_destino: cidade_destino.toString(),
        data_partida: formatarDataISO(data_partida),
        data_retorno: formatarDataISO(data_retorno),
        viajantes: viajantes.toString(),
    });

    return fetchApi<ServicoCard[]>(
        `/servico/categoria/${subEtapaAtual}?${params}`,
    );
};

export const fetchServicoModalGET = (
    servicoId: number,
): Promise<ServicoModal> => {
    return fetchApi<ServicoModal>(`/servico/${servicoId}`);
};
