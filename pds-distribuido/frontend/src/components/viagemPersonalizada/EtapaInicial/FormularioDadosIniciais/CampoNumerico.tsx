'use client';

import { Input } from "@/components/ui/input";
import { Calendar } from "lucide-react";
import { useState } from "react";

export default function CampoNumerico() {
    const [dias, setDias] = useState<number | null>(null);

    const formatarDias = (valor: number | null): string => {
        if (valor === null) return "";
        return `${valor} ${valor === 1 ? "dia" : "dias"}`;
    };

    const converterDias = (valor: string): number | null => {
        const apenasNumeros = valor.replace(/\D/g, "");

        if (!apenasNumeros) return null;

        const numero = Number(apenasNumeros);

        return Math.min(Math.max(numero, 1), 999);
    };

    return (
        <div className={`bg-neutral-100 ${ dias ? 'text-amber-600' : 'text-muted-foreground' } flex items-center px-4 rounded-md`}>
            <Calendar className="size-4 shrink-0" />

            <Input 
                type="string"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Duração"
                className={`bg-transparent w-18 px-0 pl-2 text-sm border-none rounded-none shadow-none focus-visible:ring-0 focus:outline-none`}
                value={formatarDias(dias)}
                onChange={(e) => setDias(converterDias(e.target.value))}
            />
        </div>
    )
}