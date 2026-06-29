'use client';

import { BarraPesquisa } from '@/components/common/BarraPesquisa/BarraPesquisa';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada';
import {
    OrdenacaoViagem,
    ORDENACAO_OPTIONS,
} from '@/contexts/ContextoViagemPersonalizada/types';
import { ArrowUpDown } from 'lucide-react';

const ORDENACAO_LABELS: Record<OrdenacaoViagem, string> = {
    MAX_PRECO: 'Maior preço',
    MIN_PRECO: 'Menor preço',
    RECENTE: 'Mais recente',
    ANTIGO: 'Mais antigo',
    MAIOR_AVALIACAO: 'Maior avaliação',
    MENOR_AVALIACAO: 'Menor avaliação',
};

interface AreaFiltrosProps {
    placeholder: string;
}

export default function AreaFiltros({ placeholder }: AreaFiltrosProps) {
    const {
        state: { filtrosServico },
        setSearchBar,
        setOrdenacao,
    } = useViagemPersonalizada();

    const { search, ordenacao } = filtrosServico;

    const isOrdenacaoViagem = (valor: unknown): valor is OrdenacaoViagem => {
        return ORDENACAO_OPTIONS.includes(valor as OrdenacaoViagem);
    };

    return (
        <div className="flex justify-center items-center gap-3">
            <BarraPesquisa
                placeholder={placeholder}
                value={search}
                onChange={setSearchBar}
            />

            <Select
                value={ordenacao ?? ''}
                onValueChange={(valor) =>
                    setOrdenacao(
                        valor && isOrdenacaoViagem(valor) ? valor : null,
                    )
                }
            >
                <SelectTrigger
                    aria-label="Ordenar serviços"
                    className="
                        w-fit gap-2 h-10 px-3 rounded-sm cursor-pointer
                        border-indigo-950 text-indigo-950
                        focus:ring-0 focus:ring-offset-0 focus:border-indigo-950
                        data-[size=default]:h-10
                    "
                >
                    <ArrowUpDown className="size-4 shrink-0" />
                    <SelectValue placeholder="Ordenar" />
                </SelectTrigger>

                <SelectContent>
                    <SelectItem value={' '}>Nenhum</SelectItem>
                    {ORDENACAO_OPTIONS.map((opcao) => (
                        <SelectItem key={opcao} value={opcao}>
                            {ORDENACAO_LABELS[opcao]}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
