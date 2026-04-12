'use client';

import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useReducer,
} from 'react';
import { estadoInicialViagemPersonalizada, reducer } from './reducer';
import {
    EstadoViagemPersonalizada,
    TipoContextoViagemPersonalizada,
} from './types';
import { ViagemPOST } from '@/types/viagem';
import { formatarPreco } from '@/lib/formatacao';
import { servicos } from '@/lib/utils/dados/DadosMocados';

const ContextoViagemPersonalizada = createContext<
    TipoContextoViagemPersonalizada | undefined
>(undefined);

export const ViagemPersonalizadaProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [estado, despachar] = useReducer(
        reducer,
        estadoInicialViagemPersonalizada,
    );

    // Carregar dados salvos do localStorage ao montar o componente
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const cache = localStorage.getItem('viagem_rudia');
        if (cache) {
            try {
                const dados: EstadoViagemPersonalizada = JSON.parse(cache);
                if (dados && dados.viagem && dados.etapa) {
                    despachar({
                        type: 'CARREGAR_DADOS_SALVOS',
                        payload: dados,
                    });
                }
            } catch (error) {
                console.error(
                    'Erro ao carregar dados salvos da viagem personalizada:',
                    error,
                );
            }
        }
    }, []);

    // Salvar dados no localStorage sempre que o estado mudar
    useEffect(() => {
        if (typeof window === 'undefined') return;
        localStorage.setItem('viagem_rudia', JSON.stringify(estado));
    }, [estado]);

    const atualizarAtributo: TipoContextoViagemPersonalizada['atualizarAtributo'] =
        <C extends keyof ViagemPOST>(campo: C, valor: ViagemPOST[C]) => {
            despachar({
                type: 'ATUALIZAR_ATRIBUTO',
                payload: { campo, valor },
            });
        };

    const atualizarViagem: TipoContextoViagemPersonalizada['atualizarViagem'] =
        (payload) => {
            despachar({ type: 'ATUALIZAR_VIAGEM', payload });
        };

    const atualizarEtapa: TipoContextoViagemPersonalizada['atualizarEtapa'] = (
        etapa,
    ) => {
        despachar({ type: 'ATUALIZAR_ETAPA', payload: etapa });
    };

    const atualizarValorTotal: TipoContextoViagemPersonalizada['atualizarValorTotal'] =
        (valor_total) => {
            despachar({ type: 'ATUALIZAR_VALOR_TOTAL', payload: valor_total });
        };

    const resetarViagemPersonalizada: TipoContextoViagemPersonalizada['resetarViagemPersonalizada'] =
        () => {
            despachar({ type: 'RESETAR_VIAGEM_PERSONALIZADA' });
        };

    const precoPorId = useMemo(() => {
        return new Map(servicos.map((s) => [s.id, s.preco_medio]));
    }, [servicos]);

    const calcularValorTotalViagem = (viagem: ViagemPOST) => {
        const total =
            (viagem.hospedagem ? (precoPorId.get(viagem.hospedagem) ?? 0) : 0) +
            (viagem.transporte ? (precoPorId.get(viagem.transporte) ?? 0) : 0) +
            viagem.lazer.reduce(
                (acc, id) => acc + (precoPorId.get(id) ?? 0),
                0,
            ) +
            viagem.alimentacao.reduce(
                (acc, id) => acc + (precoPorId.get(id) ?? 0),
                0,
            );

        return formatarPreco(total);
    };

    const valorTotalViagem = useMemo(() => {
        return calcularValorTotalViagem(estado.viagem);
    }, [estado.viagem]);

    return (
        <ContextoViagemPersonalizada.Provider
            value={{
                estado,
                atualizarAtributo,
                atualizarViagem,
                atualizarEtapa,
                atualizarValorTotal,
                resetarViagemPersonalizada,
            }}
        >
            {children}
        </ContextoViagemPersonalizada.Provider>
    );
};

export const useViagemPersonalizada = () => {
    const contexto = useContext(ContextoViagemPersonalizada);
    if (!contexto) {
        throw new Error(
            'useViagemPersonalizada deve ser usado dentro de um <ViagemPersonalizadaProvider>',
        );
    }
    return contexto;
};
