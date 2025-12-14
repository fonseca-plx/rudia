'use client';

import { createContext, useContext } from "react";
import { TipoContextoViagemPersonalizada } from "./types";

const ContextoViagemPersonalizada = createContext<TipoContextoViagemPersonalizada | undefined>(undefined);


export const ViagemPersonalizadaProvider = ({ children }: { children: React.ReactNode }) => {

    return (
        <ContextoViagemPersonalizada.Provider value={{}}>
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