'use client';

import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useReducer,
} from 'react';
import {
    FiltrosServico,
    IViagemPersonalizadaContextType,
    OrdenacaoViagem,
    ViagemPersonalizadaState,
} from './types';
import { initialState, reducer } from './reducer';

const ViagemPersonalizadaContext = createContext<
    IViagemPersonalizadaContextType | undefined
>(undefined);

export const ViagemPersonalizadaProvider = ({
    children,
}: {
    children: ReactNode;
}) => {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const cache = localStorage.getItem('viagem_personalizada');
        if (!cache) return;

        try {
            const dados: ViagemPersonalizadaState = JSON.parse(cache);
            dispatch({ type: 'LOAD_CACHE', payload: dados });
        } catch (error) {
            console.error(
                'Erro ao carregar cache da viagem personalizada.',
                error,
            );
        }
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        localStorage.setItem(
            'viagem_personalizada',
            JSON.stringify(state),
        );
    }, [state]);

    return (
        <ViagemPersonalizadaContext.Provider
            value={{
                state,

                atualizarAtributo: (campo, valor) =>
                    dispatch({
                        type: 'ATUALIZAR_ATRIBUTO',
                        payload: { campo, valor },
                    }),

                resetEtapasServico: useCallback(
                    () => dispatch({ type: 'RESET_ETAPAS_SERVICO' }),
                    [],
                ),

                atualizarEtapa: (payload) =>
                    dispatch({
                        type: 'ATUALIZAR_ETAPA',
                        payload,
                    }),

                resetViagemPersonalizada: () =>
                    dispatch({
                        type: 'RESET_VIAGEM_PERSONALIZADA',
                    }),

                setErros: (payload) =>
                    dispatch({
                        type: 'SET_ERRORS',
                        payload,
                    }),

                setServerErro: (payload) =>
                    dispatch({
                        type: 'SET_SERVER_ERROR',
                        payload,
                    }),

                cleanErros: () =>
                    dispatch({
                        type: 'CLEAR_ERRORS',
                    }),

                setSearchBar: (payload) =>
                    dispatch({
                        type: 'SET_SEARCH_BAR',
                        payload,
                    }),

                setOrdenacao: (payload: OrdenacaoViagem | null) =>
                    dispatch({
                        type: 'SET_ORDENACAO',
                        payload,
                    }),

                setPaginacao: (
                    payload: Partial<FiltrosServico['paginacao']>,
                ) =>
                    dispatch({
                        type: 'SET_PAGINACAO',
                        payload,
                    }),
            }}
        >
            {children}
        </ViagemPersonalizadaContext.Provider>
    );
};

export const useViagemPersonalizada = () => {
    const contexto = useContext(ViagemPersonalizadaContext);

    if (!contexto) {
        throw new Error(
            'useViagemPersonalizada deve ser usado dentro de um <ViagemPersonalizadaProvider>',
        );
    }

    return contexto;
};