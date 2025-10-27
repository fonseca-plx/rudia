'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Estrelas } from "@/lib/utils/EstrelasAvaliacao";
import { Servico } from "@/lib/utils/InterfacesRequisicao";
import { memo } from 'react';
import { formatarPreco } from "@/lib/utils/FormatarPreco";

interface CardProps {
    servico: Servico;
    onClick: (servico: Servico) => void;
}

export const CardServico = memo(function CardServico({ servico, onClick } : CardProps) {
    return (
        <Card onClick={() => onClick(servico)} className="w-[220px] h-[300px] p-0 gap-0 overflow-hidden cursor-pointer transition-transform duration-300 ease-in-out hover:-translate-y-1">
            <figure className='relative w-[220px] h-[180px]'>
                <Image
                    src={servico.imagem_capa}
                    alt={`Imagem do Serviço ${servico.nome}`}
                    fill
                    className="object-cover"
                />
            </figure>
            <CardHeader>
                <CardTitle className="text-center text-base mt-5 mb-4 truncate">{servico.nome}</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between text-sm">
                <div className="flex gap-0.5">{Estrelas(servico.avaliacao_geral)}</div>
                <p>{formatarPreco(servico.preco_medio)}</p>
            </CardContent>
        </Card>
    )
});