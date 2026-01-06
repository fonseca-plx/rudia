'use client';

import { createContext, useContext, useEffect, useReducer } from "react";
import { estadoInicialViagemPersonalizada, reducer } from "./reducer";
import { EstadoViagemPersonalizada, TipoContextoViagemPersonalizada } from "./types";
import { keyof } from "zod";
import { ViagemPOST } from "@/types/viagem";

const ContextoViagemPersonalizada = createContext<TipoContextoViagemPersonalizada | undefined>(undefined);

export const ViagemPersonalizadaProvider = ({ children }: { children: React.ReactNode }) => {
    const [estado, despachar] = useReducer(reducer, estadoInicialViagemPersonalizada);

    // Carregar dados salvos do localStorage ao montar o componente
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const cache = localStorage.getItem('viagem_rudia');
        if (cache) {
            try {
                const dados: EstadoViagemPersonalizada = JSON.parse(cache);
                if (dados && dados.viagem && dados.etapaAtual) {
                    despachar({ type: "CARREGAR_DADOS_SALVOS", payload: dados });
                }
            } catch (error) {
                console.error("Erro ao carregar dados salvos da viagem personalizada:", error);
            }
        }
    }, []);

    // Salvar dados no localStorage sempre que o estado mudar
    useEffect(() => {
        if (typeof window === 'undefined') return;
        localStorage.setItem('viagem_rudia', JSON.stringify(estado));
    }, [estado]);

    const atualizarAtributo: TipoContextoViagemPersonalizada["atualizarAtributo"] = <
        C extends keyof ViagemPOST
    >(campo: C, valor: ViagemPOST[C]) => {
        despachar({ type: "ATUALIZAR_ATRIBUTO", payload: { campo, valor } });
    };

    const atualizarViagem: TipoContextoViagemPersonalizada["atualizarViagem"] = (payload) => {
        despachar({ type: "ATUALIZAR_VIAGEM", payload });
    }

    const atualizarEtapa: TipoContextoViagemPersonalizada["atualizarEtapa"] = (etapa) => {
        despachar({ type: "ATUALIZAR_ETAPA", payload: etapa });
    }

    const resetarViagemPersonalizada: TipoContextoViagemPersonalizada["resetarViagemPersonalizada"] = () => {
        despachar({ type: "RESETAR_VIAGEM_PERSONALIZADA" });
    }

    return (
        <ContextoViagemPersonalizada.Provider value={{
            estado,
            atualizarAtributo,
            atualizarViagem,
            atualizarEtapa,
            resetarViagemPersonalizada
        }}>
            {children}
        </ContextoViagemPersonalizada.Provider>
    )
}

export const useViagemPersonalizada = () => {
    const contexto = useContext(ContextoViagemPersonalizada);
    if (!contexto) {
        throw new Error("useViagemPersonalizada deve ser usado dentro de um <ViagemPersonalizadaProvider>");
    }
    return contexto;
}