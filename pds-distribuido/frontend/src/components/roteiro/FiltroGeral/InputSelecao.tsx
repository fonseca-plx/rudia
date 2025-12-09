'use client';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
} from '@/components/ui/select';
import { MapPin } from 'lucide-react';
import { EtapasType, SetAtributo } from '@/app/roteiro/context/types';
import { Cidade } from '@/types/InterfacesRequisicao';
import { useFetchCidades } from '@/hooks/useCidades';

interface InputSelecaoProps {
    cidadeDestino: number | null;
    setCidadeDestino: SetAtributo;
    etapaAtual: EtapasType;
}

export default function InputSelecao({
    cidadeDestino,
    setCidadeDestino,
    etapaAtual,
}: InputSelecaoProps) {
    const { cidades, loading } = useFetchCidades();
    const cidadeSelecionada = cidades.find((c) => c.id === cidadeDestino);
    const desabilitado = loading || etapaAtual === 3;

    return (
        <Select
            value={cidadeDestino?.toString() ?? undefined}
            onValueChange={(novoValor) =>
                setCidadeDestino(
                    'etapa1',
                    'cidade_destino',
                    novoValor ? Number(novoValor) : null,
                )
            }
            disabled={desabilitado}
        >
            <SelectTrigger className="bg-gray-100 border-none focus-visible:ring-0 focus:outline-none cursor-pointer">
                <MapPin
                    className={`w-4 h-4 ${
                        cidadeDestino ? 'text-amber-500' : ''
                    }`}
                />
                <span className={`${cidadeDestino ? 'text-amber-500' : ''}`}>
                    {loading
                        ? 'Carregando...'
                        : cidadeSelecionada
                        ? cidadeSelecionada.nome
                        : 'Destino'}
                </span>
            </SelectTrigger>

            <SelectContent className="w-full">
                {!loading &&
                    cidades.map((cidade: Cidade) => (
                        <SelectItem key={cidade.id} value={`${cidade.id}`}>
                            {cidade.nome}
                        </SelectItem>
                    ))}
            </SelectContent>
        </Select>
    );
}
