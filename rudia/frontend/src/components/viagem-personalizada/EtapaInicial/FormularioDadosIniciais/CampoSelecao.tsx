'use client';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
} from '@/components/ui/select';

import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada/ContextoViagemPersonalizada';
import { MapPin } from 'lucide-react';
import { CidadeGET } from '@/types/cidadeEstado';
import { useObterCidades } from '@/hooks/useCidades';

export default function CampoSelecao() {
    const { cidades, carregando, erro } = useObterCidades();
    const { estado, atualizarAtributo } = useViagemPersonalizada();
    const { viagem } = estado;

    const cidadeSelecionada = cidades.results.find(
        (cidade) => cidade.id === viagem.cidade_destino,
    );

    return (
        <Select
            value={viagem.cidade_destino?.toString() ?? undefined}
            onValueChange={(novoValor) =>
                atualizarAtributo('cidade_destino', parseInt(novoValor))
            }
            disabled={carregando || !!erro}
        >
            <SelectTrigger className="bg-neutral-100 border-none focus-visible:ring-0 focus:outline-none cursor-pointer">
                <MapPin
                    className={`size-4 
                        ${carregando ? 'text-muted-foreground' : erro ? 'text-red-600' : viagem.cidade_destino ? 'text-amber-600' : 'text-muted-foreground'}
                    `}
                />
                {carregando ? (
                    <span className="text-sm text-muted-foreground">
                        Carregando...
                    </span>
                ) : erro ? (
                    <span className="text-sm text-red-600">
                        Erro ao carregar cidades
                    </span>
                ) : (
                    <span
                        className={`text-sm ${viagem.cidade_destino ? 'text-amber-600' : 'text-muted-foreground'}`}
                    >
                        {cidadeSelecionada ? cidadeSelecionada.nome : 'Onde'}
                    </span>
                )}
            </SelectTrigger>

            <SelectContent>
                {cidades &&
                    cidades.results.map((cidade: CidadeGET) => (
                        <SelectItem key={cidade.id} value={`${cidade.id}`}>
                            {cidade.nome}
                        </SelectItem>
                    ))}
            </SelectContent>
        </Select>
    );
}
