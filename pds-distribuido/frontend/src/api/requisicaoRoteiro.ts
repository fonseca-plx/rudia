import {
    Etapa1,
    Etapa2,
    Etapa3,
    RoteiroPOST,
} from '@/types/InterfacesRequisicao';
import { fetchApi } from './fetchApi';
import { formatarDataISO } from '@/lib/utils/formatacao';

export const fetchRoteiroPOST = async (
    etapa1: Etapa1,
    etapa2: Etapa2,
    etapa3: Etapa3,
) => {
    const body = {
        rudiero: 2,
        cidade: etapa1.cidade_destino,
        data_partida: formatarDataISO(etapa1.data_partida),
        data_retorno: formatarDataISO(etapa1.data_retorno),
        viajantes: etapa1.viajantes,
        hospedagem: etapa2.hospedagem,
        transporte: etapa2.transporte,
        lazer: etapa2.lazer,
        alimentacao: etapa2.alimentacao,
        nome: etapa3.nome,
        descricao: etapa3.descricao,
        visibilidade: etapa3.visibilidade,
    };

    console.log(JSON.stringify(body));

    try {
        await fetchApi('/roteiro/', {
            method: 'POST',
            body: JSON.stringify(body),
        });
    } catch (error) {
        console.error('Erro ao salvar roteiro:', error);
        throw error;
    }
};
