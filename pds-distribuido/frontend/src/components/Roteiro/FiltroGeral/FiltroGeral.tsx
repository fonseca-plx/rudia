'use client'

import InputCalendario from "./InputCalendario";
import { useState } from "react";
import InputSelecao from "./InputSelecao";
import { Input } from "@/components/ui/input";
import { User, Check, CheckCheck } from "lucide-react";
import { NumeroViajantes } from "@/components/utils/utils";
import { Button } from "@/components/ui/button";

export default function FiltroGeral() {
    // Filtros
    const [destino, setDestino] = useState<string | undefined>(undefined);
    const [dataPartida, setDataPartida] = useState<Date | undefined>(undefined);
    const [dataRetorno, setDataRetorno] = useState<Date | undefined>(undefined);
    const [viajantes, setViajantes] = useState<number | undefined>(undefined);

    const ativo = destino && dataPartida && dataRetorno && viajantes;

    return (
        <div className="flex items-center p-1.5 gap-1.5 border-2 border-amber-500 rounded-md text-sm">
            <InputSelecao cidade={destino} setCidade={setDestino} />

            <InputCalendario data={dataPartida} setData={setDataPartida} label="Ida" minData={undefined} maxData={dataRetorno} />

            <InputCalendario data={dataRetorno} setData={setDataRetorno} label="Volta" minData={dataPartida} />

            {/* Não está Completo! */}
            <div className={`flex items-center justify-center bg-gray-100 ${viajantes ? "text-amber-500" : "text-gray-500"} w-34 relative text-sm rounded-md gap-2`}>
                <User className="w-4 h-4" />
                <Input 
                    placeholder="Viajantes"
                    className="bg-transparent w-16 p-0 shadow-none text-sm border-none focus-visible:ring-0 focus:outline-none"
                    value={viajantes && `${viajantes} ${viajantes < 1? "Viajante": "Viajantes"}`}
                    onChange={evento => {
                        setViajantes(Number(evento.target.value));
                    }}
                />
            </div>

            <Button 
                size="icon" 
                variant="ghost" 
                className={` ${ativo ? "bg-amber-500 text-white hover:bg-amber-500 hover:text-green-800" : "bg-gray-100 text-gray-500"} cursor-pointer`}
                disabled={ativo === undefined}
            >
                <Check className="w-4 h-4 font-bold"/>
            </Button>
        </div>
    )
}