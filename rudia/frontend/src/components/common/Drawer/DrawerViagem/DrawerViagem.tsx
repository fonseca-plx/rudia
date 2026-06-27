'use client';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import Image from 'next/image';
import DadosGeraisViagem from './DadosGeraisViagem';
import ListaServicosViagem from './ListaServicosViagem';
import { useState } from 'react';
import { Banknote, MapPin, UsersRound, X } from 'lucide-react';
import { useViagemPorId } from '@/hooks/useViagemPorId';
import {
    formatarLocalizacao,
    formatarPreco,
    formatarViajantes,
    formatarViajantesAdultosCriancas,
} from '@/lib/formatacao';
import {
    AbaDrawerViagem,
    ABAS_VIAGEM,
    CLASSE_ABA_ATIVA,
    CLASSE_ABA_INATIVA,
    URL_IMAGEM_CAPA,
} from '../utils';

interface DrawerViagemProps {
    onClose: () => void;
    viagemId: number;
    onVerPerfilRudiero?: () => void;
}

export default function DrawerViagem({ onClose, viagemId }: DrawerViagemProps) {
    const { viagem, carregando, erro } = useViagemPorId(viagemId);
    const [abaSelecionada, setAbaSelecionada] =
        useState<AbaDrawerViagem>('visao-geral');

    if (carregando) {
        return (
            <div className="flex justify-center items-center h-full">
                <Spinner className="text-amber-600 size-16" />
            </div>
        );
    }

    if (erro || !viagem) {
        return (
            <div className="flex justify-center items-center h-full">
                <Button
                    variant="destructive"
                    className="text-white cursor-pointer"
                    onClick={onClose}
                >
                    <X className="size-6" /> Erro ao buscar o serviço!
                </Button>
            </div>
        );
    }

    const {
        nome,
        orcamento_total,
        total_viajantes,
        cidade_destino,
        descricao,
        dias,
        viajantes_adultos,
        viajantes_criancas,
        visibilidade,
        data_criacao,
        servicos,
    } = viagem;

    const orcamento = formatarPreco(orcamento_total);
    const destino = formatarLocalizacao(cidade_destino);
    const duracao = `${dias} ${dias > 1 ? 'dias' : 'dia'}`;
    const viajantes = formatarViajantes(total_viajantes);
    const viajantesAdultosCriancas = formatarViajantesAdultosCriancas(
        viajantes_adultos,
        viajantes_criancas,
    );

    return (
        <>
            <div className="relative w-full h-full bg-gray-300">
                <Image
                    src={URL_IMAGEM_CAPA}
                    alt={`Imagem do serviço ${nome}`}
                    fill
                    unoptimized
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-700 transition-colors shadow-md"
                    aria-label="Fechar"
                    type="button"
                >
                    <X size={18} />
                </button>
                <h2 className="absolute bottom-4 left-6 text-3xl font-bold text-white tracking-wide">
                    {nome}
                </h2>
            </div>

            <div className="px-6 py-3">
                <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-2 text-amber-600 font-bold text-lg">
                        <Banknote />
                        {orcamento}
                    </div>
                    <div className="flex items-center gap-2 bg-amber-400/10 text-sm px-3 py-2 rounded-full">
                        <UsersRound className="size-4" /> {viajantes}
                    </div>
                </div>

                <div className="flex items-center text-sm text-gray-600 mb-6">
                    <MapPin size={16} className="mr-1.5 shrink-0" />
                    {destino}
                </div>

                <div className="flex border-b border-gray-100 px-6">
                    {ABAS_VIAGEM.map((aba) => (
                        <button
                            key={aba.id}
                            type="button"
                            className={
                                abaSelecionada === aba.id
                                    ? CLASSE_ABA_ATIVA
                                    : CLASSE_ABA_INATIVA
                            }
                            onClick={() => setAbaSelecionada(aba.id)}
                        >
                            {aba.rotulo}
                        </button>
                    ))}
                </div>

                {abaSelecionada === 'visao-geral' ? (
                    <DadosGeraisViagem
                        descricao={descricao}
                        duracao={duracao}
                        viajantes={viajantesAdultosCriancas}
                        dataCriacao={data_criacao}
                        visibilidade={visibilidade}
                    />
                ) : (
                    <ListaServicosViagem servicos={servicos} />
                )}
            </div>
        </>
    );
}
