// Função para o Hook useReducer()

import { Visibilidade } from '@/types/InterfacesRequisicao';
import { Action, ProgressoRoteiro } from './types';

export const estadoInicial: ProgressoRoteiro = {
    roteiro: {
        etapa1: {
            cidade_destino: null,
            data_partida: null,
            data_retorno: null,
            viajantes: null,
        },
        etapa2: {
            hospedagem: null,
            transporte: null,
            lazer: [],
            alimentacao: [],
        },
        etapa3: { nome: '', descricao: '', visibilidade: Visibilidade.PRIVADO },
    },
    progresso: {
        etapaAtual: 1,
        subEtapaAtual: null,
    },
};

export const reducer = (state: ProgressoRoteiro, action: Action) => {
    switch (action.type) {
        case 'SET_ATRIBUTO':
            const etapa = action.etapa;
            const campo =
                action.campo as keyof (typeof state.roteiro)[typeof etapa];

            return {
                ...state,
                roteiro: {
                    ...state.roteiro,
                    [action.etapa]: {
                        ...state.roteiro[etapa],
                        [campo]: action.valor,
                    },
                },
            };

        case 'SET_ROTEIRO':
            return { ...state, roteiro: action.payload };

        case 'SET_ETAPA':
            return {
                ...state,
                progresso: { ...state.progresso, etapaAtual: action.etapa },
            };

        case 'SET_SUB_ETAPA':
            return {
                ...state,
                progresso: {
                    ...state.progresso,
                    subEtapaAtual: action.subEtapa,
                },
            };

        case 'LOAD_CACHE':
            return action.payload;

        case 'RESET_PROGRESSO':
            return estadoInicial;

        default:
            return state;
    }
};
