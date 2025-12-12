'use client'

import { Input } from "@/components/ui/input";
import { User } from "lucide-react";
import { EtapasType, SetAtributo } from "@/app/roteiro/context/types";

interface InputViajantesProps {
    viajantes: number | null;
    setViajantes: SetAtributo;
    etapaAtual: EtapasType; 
}

export default function InputViajantes({ viajantes, setViajantes, etapaAtual }: InputViajantesProps) {
    const viajantesDefinido = viajantes && viajantes > 0;

    const controleInput = (evento: React.ChangeEvent<HTMLInputElement>) => {
        const n = Number(evento.target.value.replace(/\D/g, "")) || null;
        setViajantes("etapa1", "viajantes", n && Math.min(Math.max(n, 1), 99));
    }

    const desabilitado = etapaAtual === 3;

    return (
        <div className={ `flex items-center justify-center bg-gray-100 ${ viajantesDefinido ? "text-amber-500" : "text-gray-500" } ${ desabilitado ? "opacity-50 cursor-not-allowed" : "cursor-pointer" } w-34 text-sm rounded-md px-2` }>
            <User className="w-4 h-4 mr-1 shrink-0" />

            <Input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Viajantes"
                value={ viajantes === null ? "" : viajantes }
                onChange={ controleInput }
                className={ `bg-transparent cursor-text ${ viajantesDefinido ? "w-6 text-amber-500 text-center" : "w-16 text-gray-500" } p-0 shadow-none text-sm border-none focus-visible:ring-0 focus:outline-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance:textfield]` }
                disabled={ desabilitado }
            />

            { viajantesDefinido && (
                <span className="ml-1 whitespace-nowrap">
                { viajantes === 1 ? "Viajante" : "Viajantes" }
                </span>
            ) }
        </div>
    )
}