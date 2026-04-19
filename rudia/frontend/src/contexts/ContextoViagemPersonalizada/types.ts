import { CriarViagemRequestDTO } from '@/schemas/viagem.schema';

export interface IViagemPersonalizadaContextType {
    state: ViagemPersonalizadaState;
    atualizarAtributo: <C extends keyof CriarViagemRequestDTO>(
        campo: C,
        valor: CriarViagemRequestDTO[C],
    ) => void;
    atualizarEtapa: (payload: number) => void;
    atualizarValorTotal: (payload: number) => void;
    resetViagemPersonalizada: () => void;
}

export interface ViagemPersonalizadaState {
    etapa: number;
    viagem: CriarViagemRequestDTO;
    valor_total: number;
}

export type AtualizarAtributoActionType<
    C extends keyof CriarViagemRequestDTO = keyof CriarViagemRequestDTO,
> = {
    type: 'ATUALIZAR_ATRIBUTO';
    payload: {
        campo: C;
        valor: CriarViagemRequestDTO[C];
    };
};

export type ViagemPersonalizadaAction =
    | AtualizarAtributoActionType
    | { type: 'ATUALIZAR_ETAPA'; payload: number }
    | { type: 'ATUALIZAR_VALOR_TOTAL'; payload: number }
    | { type: 'RESET_VIAGEM_PERSONALIZADA' }
    | { type: 'LOAD_CACHE'; payload: ViagemPersonalizadaState };
