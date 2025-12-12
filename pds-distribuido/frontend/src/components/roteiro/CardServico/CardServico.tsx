'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { memo, useCallback } from 'react';
import Image from 'next/image';
import { Estrelas } from '@/components/common/EstrelasAvaliacao';
import {
    CategoriaNome,
    Etapa2,
    ServicoCard,
} from '@/types/InterfacesRequisicao';
import { servicoEstaSelecionado } from '@/lib/utils/servicoUtils';
import { subEtapas } from '@/app/roteiro/context/subEtapas';
import { formatarPreco } from '@/lib/utils/formatacao';

interface CardProps {
    etapa2: Etapa2;
    subEtapaAtual: CategoriaNome | null;
    servico: ServicoCard;
    onClick: (servico: ServicoCard) => void;
}

export const CardServico = memo(function CardServico({
    etapa2,
    subEtapaAtual,
    servico,
    onClick,
}: CardProps) {
    const cor =
        subEtapas.find((subEtapa) => subEtapa.nome === subEtapaAtual)
            ?.corCheck || 'transparent';

    const onClickFunction = useCallback(() => {
        onClick(servico);
    }, [onClick, servico]);

    return (
        <Card
            onClick={onClickFunction}
            onKeyDown={(e) => e.key === 'Enter' && onClickFunction()}
            tabIndex={0}
            role="button"
            aria-label={`Abrir detalhes do serviço ${servico.nome}`}
            className="
                w-[220px] h-[300px] p-0 gap-0 overflow-hidden cursor-pointer 
                transition-transform duration-300 ease-in-out hover:-translate-y-1 
                focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary
            "
            style={{
                border: `${
                    servicoEstaSelecionado(etapa2, subEtapaAtual, servico)
                        ? `3px solid ${cor}`
                        : 'none'
                }`,
            }}
        >
            <figure className="relative w-[220px] h-[180px]">
                <Image
                    src={servico.imagem_capa}
                    alt={`Imagem do Serviço ${servico.nome}`}
                    fill
                    unoptimized
                    priority
                    className="object-cover"
                    sizes="220px"
                />
            </figure>
            <CardHeader>
                <CardTitle
                    title={servico.nome}
                    className="text-center text-base mt-5 mb-4 truncate"
                >
                    {servico.nome}
                </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between text-sm">
                <div className="flex gap-0.5">
                    {Estrelas(servico.avaliacao_geral)}
                </div>
                <p>{formatarPreco(servico.preco_medio)}</p>
            </CardContent>
        </Card>
    );
});
