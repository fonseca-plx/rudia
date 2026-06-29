'use client';

import { formatarData } from '@/lib/formatacao';
import { TagDTO } from '@/schemas/categoria-tag.schema';
import { Users } from 'lucide-react';

interface DadosGeraisServicoProps {
    descricao: string;
    capacidadeMaxima: number | null | undefined;
    tags: TagDTO[];
    dataAtualizacao: string | null | undefined;
    ativo: boolean;
}

export default function DadosGeraisServico({
    descricao,
    capacidadeMaxima,
    tags,
    dataAtualizacao,
    ativo,
}: DadosGeraisServicoProps) {
    const status = ativo ? 'Ativo' : 'Inativo';
    const atualizadoEm = formatarData(dataAtualizacao);
    const capacidade = capacidadeMaxima
        ? `Até ${capacidadeMaxima} pessoas`
        : 'Não informado';

    return (
        <div className="p-6 space-y-8">
            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Descrição
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                    {descricao}
                </p>
            </section>

            <section className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#FFF0E5] flex items-center justify-center text-[#E56C00]">
                    <Users size={22} />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-gray-900">
                        Capacidade
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">{capacidade}</p>
                </div>
            </section>

            {tags.length > 0 && (
                <section>
                    <h4 className="text-sm font-bold text-gray-900 mb-3">
                        Tags
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <span
                                key={tag.id}
                                className="bg-[#EAE8F2] text-gray-700 text-xs font-medium px-3 py-1.5 rounded-md"
                            >
                                {tag.nome}
                            </span>
                        ))}
                    </div>
                </section>
            )}

            <section className="flex justify-between items-center pt-2">
                <div className="flex items-center gap-2">
                    <div
                        className={`w-2.5 h-2.5 rounded-full ${ativo ? 'bg-green-500' : 'bg-red-400'}`}
                    />
                    <span
                        className={`text-xs font-medium ${ativo ? 'text-green-600' : 'text-red-500'}`}
                    >
                        {status}
                    </span>
                </div>
                <span className="text-[10px] text-gray-400">
                    Atualizado em {atualizadoEm}
                </span>
            </section>
        </div>
    );
}
