'use client';

import {
    Card as ShadcnCard,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { EstrelasAvaliacao } from '@/lib/EstrelasAvaliacao';
import { formatarPreco } from '@/lib/formatacao';
import { DadosCard } from './type';

import Image from 'next/image';

interface CardProps {
    dados: DadosCard;
    onClick: (id: number) => void;
    selecionado?: boolean;
    className?: string;
}

export default function Card({
    dados,
    onClick,
    selecionado = false,
    className,
}: CardProps) {
    const { id, imagem, nome, preco, avaliacao } = dados;

    return (
        <ShadcnCard
            onClick={() => onClick(id)}
            onKeyDown={(evento) => evento.key === 'Enter' && onClick(id)}
            tabIndex={0}
            role="button"
            aria-label={`Abrir detalhes de ${nome}`}
            aria-pressed={selecionado}
            className={`
                w-[220px] h-fit p-0 
                gap-0 rounded-sm overflow-hidden cursor-pointer 
                transition-transform duration-300 ease-in-out hover:-translate-y-1
                bg-transparent
                ${selecionado ? 'border-2 border-amber-600' : 'border-none'}
                ${className}
            `}
        >
            <figure className="relative w-[220px] h-[180px]">
                <Image
                    src={imagem ?? ''}
                    alt={`Imagem ${nome}`}
                    fill
                    unoptimized
                    priority
                    className="object-cover rounded-md"
                />
            </figure>
            <CardHeader className="my-5 px-4 h-8">
                <CardTitle className="text-foreground text-base line-clamp-2">
                    {nome}
                </CardTitle>
            </CardHeader>
            <CardContent
                className={`flex ${avaliacao !== undefined ? 'items-center justify-between' : 'justify-end'} px-4 py-4 text-sm`}
            >
                {avaliacao !== undefined && (
                    <div className="flex gap-0.5">
                        {EstrelasAvaliacao(avaliacao)}
                    </div>
                )}
                <p className="text-amber-700 font-bold">
                    {formatarPreco(preco)}
                </p>
            </CardContent>
        </ShadcnCard>
    );
}
