'use client'

import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { MapPin } from "lucide-react";
import { cidadesMocadas } from "@/components/utils/dadosMocados";

interface InputSelecaoProps {
    cidade: string | undefined;
    setCidade: React.Dispatch<React.SetStateAction<string | undefined>>;
}

export default function InputSelecao({ cidade, setCidade } : InputSelecaoProps) {
    const cidadeSelecionada = cidadesMocadas.find(c => c.id.toString() === cidade)

    return (
        <Select value={cidade ?? undefined} onValueChange={setCidade}>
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