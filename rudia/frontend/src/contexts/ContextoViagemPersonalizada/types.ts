import { ViagemPersonalizadaStateDTO } from '@/schemas/viagem.schema';

// Erros

export type CampoErro = keyof ViagemPersonalizadaStateDTO;
export type ErrosFormulario = Record<CampoErro, string[]>;

// Ordenação

export type OrdenacaoViagem =
    | 'MAX_PRECO'
    | 'MIN_PRECO'
    | 'RECENTE'
    | 'ANTIGO'
    | 'MAIOR_AVALIACAO'
    | 'MENOR_AVALIACAO';

export const ORDENACAO_OPTIONS: OrdenacaoViagem[] = [
    'MAX_PRECO',
    'MIN_PRECO',
    'RECENTE',
    'ANTIGO',
    'MAIOR_AVALIACAO',
    'MENOR_AVALIACAO',
];

// Paginação

export interface Paginator {
    page: number;
    size: number;
}

// Filtros

export interface FiltrosServico {
    search: string;
    ordenacao: OrdenacaoViagem | null;
    paginacao: Paginator;
}

// Estado

export interface ViagemPersonalizadaState {
    etapa: number;
    viagem: ViagemPersonalizadaStateDTO;
    erros: ErrosFormulario;
    serverErro: string[];
    filtrosServico: FiltrosServico;
}

// Context

export interface IViagemPersonalizadaContextType {
    state: ViagemPersonalizadaState;
    atualizarAtributo: <C extends CampoErro>(
        campo: C,
        valor: ViagemPersonalizadaStateDTO[C],
    ) => void;
    resetEtapasServico: () => void;
    atualizarEtapa: (payload: number) => void;
    resetViagemPersonalizada: () => void;
    setErros: (payload: ErrosFormulario) => void;
    setServerErro: (payload: string[]) => void;
    cleanErros: () => void;
    setSearchBar: (valor: string) => void;
    setOrdenacao: (valor: OrdenacaoViagem | null) => void;
    setPaginacao: (payload: Partial<FiltrosServico['paginacao']>) => void;
}

// Actions

export type AtualizarAtributoActionType<
    C extends CampoErro = CampoErro,
> = {
    type: 'ATUALIZAR_ATRIBUTO';
    payload: { campo: C; valor: ViagemPersonalizadaStateDTO[C] };
};

export type ViagemPersonalizadaAction =
    | AtualizarAtributoActionType
    | { type: 'RESET_ETAPAS_SERVICO' }
    | { type: 'ATUALIZAR_ETAPA'; payload: number }
    | { type: 'RESET_VIAGEM_PERSONALIZADA' }
    | { type: 'LOAD_CACHE'; payload: ViagemPersonalizadaState }
    | {
          type: 'SET_ERRORS';
          payload: ErrosFormulario;
      }
    | {
          type: 'SET_SERVER_ERROR';
          payload: string[];
      }
    | { type: 'CLEAR_ERRORS' }
    | { type: 'SET_SEARCH_BAR'; payload: string }
    | { type: 'SET_ORDENACAO'; payload: OrdenacaoViagem | null }
    | { type: 'SET_PAGINACAO'; payload: Partial<FiltrosServico['paginacao']> };

// Helpers

export const ErrosKeys: CampoErro[] = [
    'nome',
    'descricao',
    'dias',
    'cidade_destino',
    'viajantes_adultos',
    'viajantes_criancas',
    'visibilidade',
    'hospedagem',
    'lazer',
    'alimentacao',
    'transporte',
];