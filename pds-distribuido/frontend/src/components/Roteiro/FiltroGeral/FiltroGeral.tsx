'use client'

import InputSelecao from "./InputSelecao";
import InputCalendario from "./InputCalendario";
import InputViajantes from "./InputViajantes";
import { Button } from "@/components/ui/button";

import { useState } from "react";
import { Check } from "lucide-react";

interface FiltroGeralProps {
    proximaEtapa: () => void;
}

export default function FiltroGeral({ proximaEtapa } : FiltroGeralProps) {
    // Filtros 
    const [destino, setDestino] = useState<string | undefined>(undefined);
    const [dataPartida, setDataPartida] = useState<Date | undefined>(undefined);
    const [dataRetorno, setDataRetorno] = useState<Date | undefined>(undefined);
    const [viajantes, setViajantes] = useState<string>("");

    const ativo = destino && dataPartida && dataRetorno && viajantes;
    
    return (
        <div className="flex items-center p-1.5 gap-1.5 border-2 border-amber-500 rounded-md text-sm">
            <InputSelecao cidade={destino} setCidade={setDestino} />

            <InputCalendario data={dataPartida} setData={setDataPartida} label="Ida" minData={undefined} maxData={dataRetorno} />

            <InputCalendario data={dataRetorno} setData={setDataRetorno} label="Volta" minData={dataPartida} />

            <InputViajantes viajantes={viajantes} setViajantes={setViajantes}/>

            <Button 
                size="icon" 
                variant="ghost" 
                className={` ${ativo ? "bg-amber-500 text-white hover:bg-amber-500 hover:text-green-800" : "bg-gray-100 text-gray-500"} cursor-pointer`}
                disabled={ativo === undefined}
                onClick={proximaEtapa}
            >
                <Check className="w-4 h-4 font-bold"/>
            </Button>
        </div>
    )
}
