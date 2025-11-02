'use client'

import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { MapPin } from "lucide-react";

import { SetAtributo } from "@/app/roteiro/context/types";

import { useCidades } from "@/hooks/useCidades";

import { Cidade } from "@/lib/utils/interfacesRequisicao";

interface InputSelecaoProps {
    cidadeDestino: number | null;
    setCidadeDestino: SetAtributo;
}

export default function InputSelecao({ cidadeDestino, setCidadeDestino } : InputSelecaoProps) {
    const { cidades, loading } = useCidades();

    const cidadeSelecionada = cidades.find(c => c.id === cidadeDestino);
    const converterParaNumber = (valor: string | undefined) => valor ? Number(valor) : null;

    return (
        <Select
            value={cidadeDestino?.toString() ?? undefined}
            onValueChange={novoValor => setCidadeDestino("etapa1", "cidade_destino", converterParaNumber(novoValor))}
            disabled={loading} // desabilita enquanto carrega
        >
            <SelectTrigger className="bg-gray-100 border-none focus-visible:ring-0 focus:outline-none cursor-pointer">
                <MapPin className={`w-4 h-4 ${cidadeDestino ? "text-amber-500" : ""}`} />
                <span className={`${cidadeDestino ? "text-amber-500" : ""}`}>
                    {loading ? "Carregando..." : (cidadeSelecionada ? cidadeSelecionada.nome : "Destino")}
                </span>
            </SelectTrigger>

            <SelectContent className="w-full">
                {loading ? (
                    <SelectItem value="">Carregando...</SelectItem>
                ) : (
                    cidades.map((cidade: Cidade) => (
                        <SelectItem key={cidade.id} value={`${cidade.id}`}>
                            {cidade.nome}
                        </SelectItem>
                    ))
                )}
            </SelectContent>
        </Select>
    );
}
