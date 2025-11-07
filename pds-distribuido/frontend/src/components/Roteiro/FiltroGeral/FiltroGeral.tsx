'use client'

import InputSelecao from "./InputSelecao";
import InputCalendario from "./InputCalendario";
import InputViajantes from "./InputViajantes";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useRoteiroContext } from "@/app/roteiro/context/RoteiroContext";

export default function FiltroGeral() {
    const { state, setAtributo, setEtapaAtual } = useRoteiroContext();
    
    const { etapa1 } = state.roteiro;
    const { etapaAtual } = state.progresso;

    const ativo = Object.values(etapa1).every(Boolean);
    
    return (
        <div className="flex items-center p-1.5 gap-1.5 border-2 border-amber-500 rounded-md text-sm">
            {/* Input de Cidade Destino */}
            <InputSelecao cidadeDestino={etapa1.cidade_destino} setCidadeDestino={setAtributo} etapaAtual={etapaAtual} />

            {/* Input de Data de Partida e Retorno */}
            <InputCalendario 
                data={etapa1.data_partida} 
                setData={setAtributo} 
                label="Ida" 
                minData={null} 
                maxData={etapa1.data_retorno}
                etapaAtual={etapaAtual}
            />

            <InputCalendario 
                data={etapa1.data_retorno} 
                setData={setAtributo} 
                label="Volta" 
                minData={etapa1.data_partida}
                maxData={null}
                etapaAtual={etapaAtual}
            />

            {/* Input de Viajantes */}
            <InputViajantes viajantes={etapa1.viajantes} setViajantes={setAtributo} etapaAtual={etapaAtual}/>

            { etapaAtual === 1 && (
                <Button 
                    size="icon" 
                    variant="ghost" 
                    className={`${ativo ? "bg-amber-500 text-white hover:bg-green-500 hover:text-white" : "bg-gray-100 text-gray-500"} cursor-pointer`}
                    disabled={!ativo}
                    onClick={() => setEtapaAtual(2)}
                >
                    <Check className="w-4 h-4 font-bold"/>
                </Button>
            )}
        </div>
    )
}
