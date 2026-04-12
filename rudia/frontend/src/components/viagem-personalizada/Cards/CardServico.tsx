'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EstrelasAvaliacao } from '@/components/common/EstrelasAvaliacao/EstrelasAvaliacao';
import Image from 'next/image';

import { ServicoGET, ServicosCard } from '@/types/servico';
import { cn } from '@/lib/utils';
import { formatarPreco } from '@/lib/formatacao';

interface CardServicoProps {
    servico: ServicosCard;
    onClick: (servicoId: number) => void;
    className?: string;
}

export default function CardServico({
    servico,
    onClick,
    className,
}: CardServicoProps) {
    return (
        <Card
            onClick={() => onClick(servico.id)}
            onKeyDown={(evento) =>
                evento.key === 'Enter' && onClick(servico.id)
            }
            tabIndex={0}
            role="button"
            aria-label={`Abrir detalhes do serviço ${servico.nome}`}
            className={cn(
                'w-[220px] h-[300px] p-0 gap-0 rounded-sm overflow-hidden cursor-pointer transition-transform duration-300 ease-in-out hover:-translate-y-1',
                className,
            )}
        >
            <figure className="relative w-[220px] h-[180px]">
                <Image
                    src={servico.imagem_capa_url}
                    alt={`Imagem do Serviço ${servico.nome}`}
                    fill
                    unoptimized
                    priority
                    className="object-cover"
                />
            </figure>
            <CardHeader className="my-5 px-4 h-8">
                <CardTitle className="text-foreground text-xl font-bold truncate">
                    {servico.nome}
                </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between px-4 text-sm">
                <div className="flex gap-0.5">
                    {EstrelasAvaliacao(servico.avaliacao_geral)}
                </div>
                <p>{formatarPreco(servico.preco_medio)}</p>
            </CardContent>
        </Card>
    );
}
