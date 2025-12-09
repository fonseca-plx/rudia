import { fetchApi } from './fetchApi';
import { Cidade } from '@/types/InterfacesRequisicao';

let cacheCidades: Cidade[] = [];

export const fetchCidadesGET = async (): Promise<Cidade[]> => {
    if (cacheCidades.length > 0) return cacheCidades;

    try {
        const dados = await fetchApi<Cidade[]>('/cidade/');
        cacheCidades = dados;
        return dados;
    } catch (erro) {
        console.error('Erro ao buscar cidades:', erro);
        return [];
    }
};
