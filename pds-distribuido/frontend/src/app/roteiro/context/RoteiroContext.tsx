'use client'

import { Visibilidade } from "@/lib/utils/InterfacesRequisicao";
import { createContext, useContext, useEffect, useState } from "react";

interface Etapa1 {
    cidade_destino: number | null;
    data_partida: Date | null;
    data_retorno: Date | null;
    viajantes: number;
}

interface Etapa2 {
    servicos: number[];
}

interface Etapa3 {
    nome: string;
    descricao: string;
    visibilidade: Visibilidade;
}

interface Roteiro {
    etapa1: Etapa1;
    etapa2: Etapa2;
    etapa3: Etapa3;
}

interface RoteiroContextType {
    roteiro: Roteiro;
    atualizarRoteiro: <
        E extends keyof Roteiro,
        C extends keyof Roteiro[E]
    >(etapa: E, campo: C, valor: Roteiro[E][C]) => void; 
    resetarRoteiro: () => void;
}

const ContextoRoteiro = createContext<RoteiroContextType | undefined>(undefined);

export function RoteiroProvider({ children }: { children: React.ReactNode}) {
    const [roteiro, setRoteiro] = useState<Roteiro>({
        etapa1: { cidade_destino: null, data_partida: null, data_retorno: null, viajantes: 1 },
        etapa2: { servicos: [] },
        etapa3: { nome: "", descricao: "", visibilidade: Visibilidade.PRIVADO },
    });

    const atualizarRoteiro = <E extends keyof Roteiro, C extends keyof Roteiro[E]> (etapa: E, campo: C, valor: Roteiro[E][C]) => {
        setRoteiro(anterior => ({
            ...anterior,
            [etapa]: {
                ...anterior[etapa],
                [campo]: valor
            }
        }));
    }

    const resetarRoteiro = () => {
        setRoteiro({
            etapa1: { cidade_destino: null, data_partida: null, data_retorno: null, viajantes: 1 },
            etapa2: { servicos: [] },
            etapa3: { nome: "", descricao: "", visibilidade: Visibilidade.PRIVADO },
        });
        localStorage.removeItem("roteiro_rudia");
    }

    useEffect(() => {
        const dadosRoteiro = localStorage.getItem("roteiro_rudia");
        if (dadosRoteiro) {
            try {
                setRoteiro(JSON.parse(dadosRoteiro));
            } catch (erro) {
                console.error(`Erro ao ler dados em cache: ${erro}`);
            }
        }
    }, []);

    return (
        <ContextoRoteiro.Provider value={{ roteiro, atualizarRoteiro, resetarRoteiro }}>
            {children}
        </ContextoRoteiro.Provider>
    )
}

export function useRoteiro() {
    const contexto = useContext(ContextoRoteiro);
    if (!contexto) throw new Error("useRoteiro deve ser usado dentro de RoteiroProvider");
    return contexto;
}
