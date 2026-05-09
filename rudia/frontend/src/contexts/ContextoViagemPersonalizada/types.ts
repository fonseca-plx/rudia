import { ViagemPersonalizadaStateDTO } from '@/schemas/viagem.schema';

export interface IViagemPersonalizadaContextType {
    state: ViagemPersonalizadaState;
    atualizarAtributo: <C extends keyof ViagemPersonalizadaStateDTO>(
        campo: C,
        valor: ViagemPersonalizadaStateDTO[C],
    ) => void;
    atualizarEtapa: (payload: number) => void;
    resetViagemPersonalizada: () => void;
    setError: (payload: Record<EtapasType, string[]>) => void;
}

export type EtapasType = 1 | 2 | 3 | 4 | 5 | 6;

export interface ViagemPersonalizadaState {
    etapa: number;
    viagem: ViagemPersonalizadaStateDTO;
    error: Record<EtapasType, string[]>;
}

export type AtualizarAtributoActionType<
    C extends keyof ViagemPersonalizadaStateDTO =
        keyof ViagemPersonalizadaStateDTO,
> = {
    type: 'ATUALIZAR_ATRIBUTO';
    payload: {
        campo: C;
        valor: ViagemPersonalizadaStateDTO[C];
    };
};

export type ViagemPersonalizadaAction =
    | AtualizarAtributoActionType
    | { type: 'ATUALIZAR_ETAPA'; payload: number }
    | { type: 'RESET_VIAGEM_PERSONALIZADA' }
    | { type: 'LOAD_CACHE'; payload: ViagemPersonalizadaState }
    | { type: 'SET_ERROR'; payload: Record<EtapasType, string[]> };
