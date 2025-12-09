'use client';

import { CategoriaNome, RoteiroPOST } from '@/types/InterfacesRequisicao';
import { createContext, useContext, useEffect, useReducer } from 'react';
import { ProgressoRoteiro, RoteiroContextType } from './types';
import { estadoInicial, reducer } from './reducer';

const ContextoRoteiro = createContext<RoteiroContextType | undefined>(
    undefined,
);

export function RoteiroProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(reducer, estadoInicial);

    // Carregar dados em cache do roteiro, se existi, quando entrar na página de roteiro
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const cache = localStorage.getItem('roteiro_rudia');
        if (cache) {
            try {
                const dados: ProgressoRoteiro = JSON.parse(cache);
                if (dados.roteiro && dados.progresso) {
                    dispatch({ type: 'LOAD_CACHE', payload: dados });
                }
            } catch {
                console.warn('Erro ao recarregar dados do roteiro em cache!');
            }
        }
    }, []);

    // Salvar os dados em cache toda vez que o estado do roteiro atualizar
    useEffect(() => {
        if (typeof window === 'undefined') return;
        localStorage.setItem('roteiro_rudia', JSON.stringify(state));
    }, [state]);

    const setAtributo = <
        E extends keyof RoteiroPOST,
        C extends keyof RoteiroPOST[E],
    >(
        etapa: E,
        campo: C,
        valor: RoteiroPOST[E][C],
    ) => {
        dispatch({
            type: 'SET_ATRIBUTO',
            etapa,
            campo: campo as string,
            valor,
        });
    };

    const setRoteiro = (payload: RoteiroPOST) =>
        dispatch({ type: 'SET_ROTEIRO', payload });

    const setEtapaAtual = (etapa: 1 | 2 | 3) =>
        dispatch({ type: 'SET_ETAPA', etapa });

    const setSubEtapaAtual = (subEtapa: CategoriaNome | null) =>
        dispatch({ type: 'SET_SUB_ETAPA', subEtapa });

    const resetProgressoRoteiro = () => {
        // Primeiro, remove o cache
        if (typeof window !== 'undefined') {
            localStorage.removeItem('roteiro_rudia');
        }

        // Reseta para o estado inicial
        dispatch({ type: 'RESET_PROGRESSO' });
    };

    return (
        <ContextoRoteiro.Provider
            value={{
                state,
                setAtributo,
                setRoteiro,
                setEtapaAtual,
                setSubEtapaAtual,
                resetProgressoRoteiro,
            }}
        >
            {children}
        </ContextoRoteiro.Provider>
    );
}

// Hook
export function useRoteiroContext() {
    const contexto = useContext(ContextoRoteiro);
    if (!contexto)
        throw new Error('useRoteiro deve ser usado dentro de RoteiroProvider');
    return contexto;
}
