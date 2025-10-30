'use client'

import { RoteiroPOST, Visibilidade  } from "@/lib/utils/InterfacesRequisicao";
import { createContext, useContext, useEffect, useReducer, useState } from "react";

const estadoInicial: RoteiroPOST = {
    etapa1: { cidade_destino: null, data_partida: null, data_retorno: null, viajantes: 1 },
    etapa2: { servicos: [] },
    etapa3: { nome: "", descricao: "", visibilidade: Visibilidade.PRIVADO}
}

type Action = 
    | { type: "SET_ATRIBUTO", etapa: keyof RoteiroPOST, campo: string, valor: any}
    | { type: "SET_ROTEIRO", payload: RoteiroPOST }
    | { type: "RESET_ROTEIRO" }

const reducer = (state: RoteiroPOST, action: Action) => {
    switch (action.type) {
        case "SET_ATRIBUTO":
            const etapa = action.etapa;
            const campo = action.campo as keyof typeof state[typeof etapa];

            return {
                ...state,
                [etapa]: {
                    ...state[etapa],
                    [campo]: action.valor
                }
            }
        case "SET_ROTEIRO":
            return action.payload;
        case "RESET_ROTEIRO":
            return estadoInicial;
    }
}

interface RoteiroContextType {
    roteiro: RoteiroPOST;
    atualizarAtributo: <
        E extends keyof RoteiroPOST,
        C extends keyof RoteiroPOST[E]
    >(etapa: E, campo: C, valor: RoteiroPOST[E][C]) => void; 
    atualizarRoteiro: (payload: RoteiroPOST) => void;
    resetarRoteiro: () => void;
}

const ContextoRoteiro = createContext<RoteiroContextType | undefined>(undefined);

export function RoteiroProvider({ children }: { children: React.ReactNode}) {
    const [roteiro, dispatch] = useReducer(reducer, estadoInicial);

    // Carregar dados em cache do roteiro, se existi, quando entrar na página de roteiro
    useEffect(() => {
        if (typeof window === "undefined") return;
        const cache = localStorage.getItem("roteiro_rudia");
        if(cache) {
            try {
                dispatch({ type:"SET_ROTEIRO", payload:JSON.parse(cache) });
            } catch {
                console.warn("Erro ao recarregar dados do roteiro em cache");
            }
        }
    }, [])

    // Salvar os dados em cache toda vez que o estado do roteiro atualizar
    useEffect(() => {
        if (typeof window === "undefined") return;
        localStorage.setItem("roteiro_rudia", JSON.stringify(roteiro));
    }, [roteiro]);

    const atualizarAtributo =  <
        E extends keyof RoteiroPOST, 
        C extends keyof RoteiroPOST[E]
    >(etapa: E, campo: C, valor: RoteiroPOST[E][C]) => {
        dispatch({ type: "SET_ATRIBUTO", etapa, campo: campo as string, valor });
    }

    const atualizarRoteiro = (payload: RoteiroPOST) => dispatch({ type:"SET_ROTEIRO", payload });

    const resetarRoteiro = () => dispatch({ type:"RESET_ROTEIRO" });

    return (
        <ContextoRoteiro.Provider value={{ roteiro, atualizarAtributo, atualizarRoteiro, resetarRoteiro }}>
            {children}
        </ContextoRoteiro.Provider>
    )
}

// Hook
export function useRoteiro() {
    const contexto = useContext(ContextoRoteiro);
    if (!contexto) throw new Error("useRoteiro deve ser usado dentro de RoteiroProvider");
    return contexto;
}
