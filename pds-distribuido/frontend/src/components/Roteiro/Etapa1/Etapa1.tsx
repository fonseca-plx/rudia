'use client'

import InputSelecao from "./InputSelecao";
import InputCalendario from "./InputCalendario";
import InputViajantes from "./InputViajantes";
import { Button } from "@/components/ui/button";

import { Check } from "lucide-react";

import { Etapa1 } from "@/lib/utils/interfacesRequisicao";
import { SetAtributo, SetEtapaAtual } from "@/app/roteiro/context/types";

interface RoteiroEtapa1Props {
    etapa1: Etapa1;
    setAtributo: SetAtributo;
    proximaEtapa: SetEtapaAtual;
}

export default function RoteiroEtapa1({ etapa1, setAtributo, proximaEtapa } : RoteiroEtapa1Props) {
    const ativo = etapa1.cidade_destino && etapa1.data_partida && etapa1.data_retorno && etapa1.viajantes;
    
    return (
        <div className="flex items-center p-1.5 gap-1.5 border-2 border-amber-500 rounded-md text-sm">
            {/* Input de Cidade Destino */}
            <InputSelecao cidadeDestino={etapa1.cidade_destino} setCidadeDestino={setAtributo} />

            {/* Input de Data de Partida e Retorno */}
            <InputCalendario 
                data={etapa1.data_partida} 
                setData={setAtributo} 
                label="Ida" 
                minData={null} 
                maxData={etapa1.data_retorno}
            />

            <InputCalendario 
                data={etapa1.data_retorno} 
                setData={setAtributo} 
                label="Volta" 
                minData={etapa1.data_partida}
                maxData={null}
            />

            {/* Input de Viajantes */}
            <InputViajantes viajantes={etapa1.viajantes} setViajantes={setAtributo}/>

            <Button 
                size="icon" 
                variant="ghost" 
                className={`${ativo ? "bg-amber-500 text-white hover:bg-amber-500 hover:text-green-800" : "bg-gray-100 text-gray-500"} cursor-pointer`}
                disabled={ativo === undefined}
                onClick={() => proximaEtapa(2)}
            >
                <Check className="w-4 h-4 font-bold"/>
            </Button>
        </div>
    )
}
