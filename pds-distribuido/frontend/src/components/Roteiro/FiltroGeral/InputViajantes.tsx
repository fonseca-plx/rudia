'use client'

import { User } from "lucide-react";
import { Input } from "@/components/ui/input";

interface InputViajantesProps {
    viajantes: string;
    setViajantes: React.Dispatch<React.SetStateAction<string>>; 
}

export default function InputViajantes({ viajantes, setViajantes }: InputViajantesProps) {
    const numeroViajantes = parseInt(viajantes) || 0;
    const viajantesDefinido = numeroViajantes > 0;

    const controleInput = (evento: React.ChangeEvent<HTMLInputElement>) => {
        const raw = evento.target.value.replace(/\D/g, "");
        if (!raw) return setViajantes("");

        const n = Number(raw);
        if (n < 1) return setViajantes("");
        if (n > 99) return setViajantes("99");

        setViajantes(String(n));
    }

    return (
        <div className={`flex items-center justify-center bg-gray-100 ${viajantesDefinido ? "text-amber-500" : "text-gray-500"} w-34 text-sm rounded-md px-2`}>
            <User className="w-4 h-4 mr-1 shrink-0" />

            <Input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Viajantes"
                value={viajantes}
                onChange={(evento) => controleInput(evento)}
                className={`bg-transparent cursor-text ${viajantesDefinido ? "w-6 text-amber-500 text-center" : "w-16 text-gray-500"} p-0 shadow-none text-sm border-none focus-visible:ring-0 focus:outline-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance:textfield]`}
            />

            {viajantesDefinido && (
                <span className="ml-1 whitespace-nowrap">
                {numeroViajantes === 1 ? "Viajante" : "Viajantes"}
                </span>
            )}
        </div>
    )
}