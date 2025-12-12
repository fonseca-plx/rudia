import { CategoriaNome, RoteiroPOST } from '@/types/InterfacesRequisicao';
import { ReactNode } from 'react';

// Interfaces - Contexto de Roteiro
export interface ProgressoRoteiro {
    roteiro: RoteiroPOST;
    progresso: {
        etapaAtual: EtapasType;
        subEtapaAtual: CategoriaNome | null;
    };
}

export interface RoteiroContextType {
    state: ProgressoRoteiro;
    setAtributo: SetAtributo;
    setRoteiro: SetRoteiro;
    setEtapaAtual: SetEtapaAtual;
    setSubEtapaAtual: SetSubEtapaAtual;
    resetProgressoRoteiro: ResetProgressoRoteiro;
}

// Types - Contexto de Roteiro
export type EtapasType = 1 | 2 | 3;

export type SubEtapaType = {
    nome: CategoriaNome;
    icone: ReactNode;
    cor: string;
    corCheck: string;
};

export type SetAtributo = <
    E extends keyof RoteiroPOST,
    C extends keyof RoteiroPOST[E],
>(
    etapa: E,
    campo: C,
    valor: RoteiroPOST[E][C],
) => void;

export type SetRoteiro = (payload: RoteiroPOST) => void;
export type SetEtapaAtual = (etapa: EtapasType) => void;
export type SetSubEtapaAtual = (subEtapa: CategoriaNome | null) => void;
export type ResetProgressoRoteiro = () => void;

export type Action =
    | {
          type: 'SET_ATRIBUTO';
          etapa: keyof RoteiroPOST;
          campo: string;
          valor: any;
      }
    | { type: 'SET_ROTEIRO'; payload: RoteiroPOST }
    | { type: 'SET_ETAPA'; etapa: 1 | 2 | 3 }
    | { type: 'SET_SUB_ETAPA'; subEtapa: CategoriaNome | null }
    | { type: 'LOAD_CACHE'; payload: ProgressoRoteiro }
    | { type: 'RESET_PROGRESSO' };
