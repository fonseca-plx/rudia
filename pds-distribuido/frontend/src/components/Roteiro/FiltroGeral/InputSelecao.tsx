'use client'

import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { MapPin } from "lucide-react";
import { cidadesMocadas } from "@/lib/utils/dadosMocados";
import { RoteiroPOST } from "@/lib/utils/InterfacesRequisicao";

interface InputSelecaoProps {
    cidade: number | null;
    setCidade: <
        E extends keyof RoteiroPOST, 
        C extends keyof RoteiroPOST[E]
    >(etapa: E, campo: C, valor: RoteiroPOST[E][C]) => void;
}

export default function InputSelecao({ cidade, setCidade } : InputSelecaoProps) {
    const cidadeSelecionada = cidadesMocadas.find(c => c.id === cidade);
    const converterParaNumber = (valor: string | undefined) => valor ? Number(valor) : null;

    return (
        <Select value={cidade?.toString() ?? undefined} onValueChange={ 
            novoValor => (setCidade("etapa1", "cidade_destino", converterParaNumber(novoValor)))
        }>
            <SelectTrigger className="bg-gray-100 border-none focus-visible:ring-0 focus:outline-none cursor-pointer">
                <MapPin className={`w-4 h-4 ${cidade && "text-amber-500"}`}/>
                <span className={`${cidade && "text-amber-500"}`}>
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