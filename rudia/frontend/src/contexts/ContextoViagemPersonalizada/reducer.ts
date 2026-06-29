import {
    ErrosKeys,
    FiltrosServico,
    ViagemPersonalizadaAction,
    ViagemPersonalizadaState,
} from './types';

export const criarErrosVazios = (): ViagemPersonalizadaState['erros'] =>
    ErrosKeys.reduce(
        (acc, key) => {
            acc[key] = [];
            return acc;
        },
        {} as ViagemPersonalizadaState['erros'],
    );

const initialFiltros: FiltrosServico = {
    search: '',
    ordenacao: null,
    paginacao: {
        page: 1,
        size: 3,
    },
};

const initialServicos = {
    hospedagem: null,
    transporte: null,
    alimentacao: [],
    lazer: [],
};

export const initialState: ViagemPersonalizadaState = {
    etapa: 1,
    viagem: {
        nome: '',
        descricao: '',
        dias: null,
        viajantes_adultos: 0,
        viajantes_criancas: 0,
        visibilidade: 'PRIVADO',
        cidade_destino: null,
        ...initialServicos,
    },
    erros: criarErrosVazios(),
    serverErro: [],
    filtrosServico: initialFiltros,
};

export const reducer = (
    state: ViagemPersonalizadaState,
    action: ViagemPersonalizadaAction,
): ViagemPersonalizadaState => {
    switch (action.type) {
        case 'ATUALIZAR_ATRIBUTO':
            return {
                ...state,
                viagem: {
                    ...state.viagem,
                    [action.payload.campo]: action.payload.valor,
                },
            };

        case 'RESET_ETAPAS_SERVICO':
            return {
                ...state,
                viagem: {
                    ...state.viagem,
                    ...initialServicos,
                },
            };

        case 'ATUALIZAR_ETAPA':
            return {
                ...state,
                etapa: action.payload,
                filtrosServico: initialFiltros,
            };

        case 'RESET_VIAGEM_PERSONALIZADA':
            return initialState;

        case 'LOAD_CACHE':
            return {
                ...initialState,
                ...action.payload,
                viagem: {
                    ...initialState.viagem,
                    ...action.payload.viagem,
                },
                erros: criarErrosVazios(),
                serverErro: [],
                filtrosServico: initialFiltros,
            };

        case 'SET_ERRORS':
            return {
                ...state,
                erros: action.payload,
            };

        case 'SET_SERVER_ERROR':
            return {
                ...state,
                serverErro: action.payload,
            };

        case 'CLEAR_ERRORS':
            return {
                ...state,
                erros: criarErrosVazios(),
                serverErro: [],
            };

        case 'SET_SEARCH_BAR':
            return {
                ...state,
                filtrosServico: {
                    ...state.filtrosServico,
                    search: action.payload,
                    paginacao: initialFiltros.paginacao,
                },
            };

        case 'SET_ORDENACAO':
            return {
                ...state,
                filtrosServico: {
                    ...state.filtrosServico,
                    ordenacao: action.payload,
                    paginacao: initialFiltros.paginacao,
                },
            };

        case 'SET_PAGINACAO':
            return {
                ...state,
                filtrosServico: {
                    ...state.filtrosServico,
                    paginacao: {
                        ...state.filtrosServico.paginacao,
                        ...action.payload,
                    },
                },
            };

        default:
            return state;
    }
};