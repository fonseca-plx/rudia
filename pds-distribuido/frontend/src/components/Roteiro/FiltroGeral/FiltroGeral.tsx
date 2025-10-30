'use client'

import InputSelecao from "./InputSelecao";
import InputCalendario from "./InputCalendario";
import InputViajantes from "./InputViajantes";
import { Button } from "@/components/ui/button";

import { useContext, useState } from "react";
import { Check } from "lucide-react";
import { useRoteiro } from "@/app/roteiro/context/RoteiroContext";

interface FiltroGeralProps {
    proximaEtapa: () => void;
}

export default function FiltroGeral({ proximaEtapa } : FiltroGeralProps) {
    // Filtros 
    const { roteiro, atualizarAtributo } = useRoteiro();

    const ativo = destino && dataPartida && dataRetorno && viajantes;
    
    return (
        <div className="flex items-center p-1.5 gap-1.5 border-2 border-amber-500 rounded-md text-sm">
            <InputSelecao cidade={roteiro.etapa1.cidade_destino} setCidade={atualizarAtributo} />

            <InputCalendario 
                data={roteiro.etapa1.data_partida} 
                setData={atualizarAtributo} 
                label="Ida" 
                minData={null} 
                maxData={roteiro.etapa1.data_retorno}
            />

            <InputCalendario 
                data={roteiro.etapa1.data_retorno} 
                setData={atualizarAtributo} 
                label="Volta" 
                minData={roteiro.etapa1.data_partida}
                maxData={null}
            />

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
