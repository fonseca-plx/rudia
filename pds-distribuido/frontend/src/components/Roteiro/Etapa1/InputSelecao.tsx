'use client'

import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";

import { MapPin } from "lucide-react";

import { cidadesMocadas } from "@/lib/utils/dadosMocados";
import { SetAtributo } from "@/lib/utils/InterfacesRequisicao";

interface InputSelecaoProps {
    cidadeDestino: number | null;
    setCidadeDestino: SetAtributo;
}

export default function InputSelecao({ cidadeDestino, setCidadeDestino } : InputSelecaoProps) {
    const cidadeSelecionada = cidadesMocadas.find(c => c.id === cidadeDestino);
    const converterParaNumber = (valor: string | undefined) => valor ? Number(valor) : null;

    return (
        <Select value={cidadeDestino?.toString() ?? undefined} onValueChange={ 
            novoValor => (setCidadeDestino("etapa1", "cidade_destino", converterParaNumber(novoValor)))
        }>
            <SelectTrigger className="bg-gray-100 border-none focus-visible:ring-0 focus:outline-none cursor-pointer">
                <MapPin className={`w-4 h-4 ${cidadeDestino && "text-amber-500"}`}/>
                <span className={`${cidadeDestino && "text-amber-500"}`}>
                    {cidadeSelecionada ? cidadeSelecionada.nome : "Destino"}
                </span>
            </SelectTrigger>
            <SelectContent className="w-full">
                { cidadesMocadas.map(cidade => {
                    return <SelectItem key={cidade.id} value={`${cidade.id}`} > {cidade.nome}</SelectItem>
                    })
                }
            </SelectContent>
        </Select>
    )
}