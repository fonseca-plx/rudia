'use client';

import DadoViagem from './DadoViagem';
import { Clock, UsersRound } from 'lucide-react';
import { formatarData } from '@/lib/formatacao';
import { VisibilidadeTypeDTO } from '@/schemas/geral.schema';

interface DadosGeraisViagemProps {
    descricao: string;
    duracao: string;
    viajantes: string;
    visibilidade: VisibilidadeTypeDTO;
    dataCriacao: string;
}

export default function DadosGeraisViagem({
    descricao,
    duracao,
    viajantes,
    dataCriacao,
    visibilidade,
}: DadosGeraisViagemProps) {
    const ehPublico = visibilidade !== 'PRIVADO';
    const rotuloVisibilidade = ehPublico ? 'Público' : 'Privado';
    const criadoEm = formatarData(dataCriacao);

    return (
        <div className="p-6 space-y-8">
            <section>
                <h3 className="text-gray-900 text-xl font-bold mb-3">
                    Sobre a Viagem
                </h3>
                <p className="max-h-30 text-gray-500 text-sm leading-relaxed overflow-y-scroll">
                    {descricao}
                </p>
            </section>

            <section className="flex justify-between items-start gap-4 bg-amber-400/10 p-3 rounded-md shadow-sm">
                <DadoViagem
                    icone={<Clock className="text-amber-600" />}
                    label="DURAÇÃO"
                    valor={duracao}
                />
                <DadoViagem
                    icone={<UsersRound className="text-amber-600" />}
                    label="VIAJANTES"
                    valor={viajantes}
                />
            </section>

            <section className="flex justify-between items-center pt-2">
                <div className="flex items-center gap-2">
                    <div
                        className={`w-2.5 h-2.5 rounded-full ${ehPublico ? 'bg-green-500' : 'bg-red-400'}`}
                    />
                    <span
                        className={`text-xs font-medium ${ehPublico ? 'text-green-600' : 'text-red-500'}`}
                    >
                        {rotuloVisibilidade}
                    </span>
                </div>
                <span className="text-xs text-gray-400">
                    Criado em {criadoEm}
                </span>
            </section>
        </div>
    );
}
