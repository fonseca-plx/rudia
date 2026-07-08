'use client';

import Image from 'next/image';
import { formatarPreco } from '@/lib/formatacao';
import { CategoriaTypeDTO } from '@/schemas/categoria-tag.schema';
import { ServicoViagemDTO } from '@/schemas/viagem.schema';

interface CardReduzidoServicoProps {
    servico: ServicoViagemDTO;
}

export default function CardReduzidoServico({
    servico,
}: CardReduzidoServicoProps) {
    const urlImagem = servico.imagem_capa_url ?? '';
    const categoria = servico.categoria as CategoriaTypeDTO;
    const preco = formatarPreco(servico.preco_medio);

    return (
        <div className="flex items-center gap-3 bg-amber-400/10 w-full p-2 shadow-md rounded-md">
            <figure className="relative w-15 h-15 rounded-md overflow-hidden">
                <img alt={`Serviço ${servico.nome}`} src={urlImagem} className='w-full h-full' />
            </figure>
            <div>
                <span className="flex items-center gap-2">
                    <h4 className="text-sm">{servico.nome}</h4>
                    <p className="text-muted-foreground text-xs">{categoria}</p>
                </span>
                <p className="text-amber-600 text-sm">{preco}</p>
            </div>
        </div>
    );
}
