'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useServicoPorId } from '@/hooks/useServicosPorId';
import { Spinner } from '@/components/ui/spinner';
import { formatarFaixaPreco, formatarLocalizacao } from '@/lib/formatacao';
import DadosGeraisServico from './DadosGeraisServico';
import { ChevronRight, CreditCard, MapPin, Star, X } from 'lucide-react';
import { ImagemUsuario } from '../../ImagemUsuario/ImagemUsuario';
import TabelaHorarios from './TabelaHorarios';
import { AbaDrawerServico, ABAS_SERVICO, CLASSE_ABA_ATIVA, CLASSE_ABA_INATIVA } from '../utils';

interface DrawerServicoProps {
    onClose: () => void;
    servicoId: number;
    onVerPerfilParceiro?: () => void;
}

export default function DrawerServico({
    onClose,
    servicoId,
    onVerPerfilParceiro,
}: DrawerServicoProps) {
    const { servico, carregando, erro } = useServicoPorId(servicoId);
    const [abaSelecionada, setAbaSelecionada] = useState<AbaDrawerServico>('visao-geral');

    if (carregando) {
        return (
            <div className="flex justify-center items-center h-full">
                <Spinner className="text-amber-600 size-16" />
            </div>
        );
    }

    if (erro || !servico) {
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
        descricao,
        imagem_capa_url,
        capacidade_maxima,
        preco_minimo,
        preco_maximo,
        cidade,
        endereco,
        avaliacoes_resumo,
        ativo,
        data_admissao,
        parceiro,
        horarios_funcionamento,
        tags,
    } = servico;

    const faixaPreco = formatarFaixaPreco(preco_minimo, preco_maximo);
    const localizacao = formatarLocalizacao(cidade, endereco);
    const avaliacao = avaliacoes_resumo.media_geral;
    const totalAvaliacoes = avaliacoes_resumo.total;

    return (
        <>
            <div className="flex-1 overflow-y-auto no-scrollbar">
                {/* Imagem de capa */}
                <div className="relative h-64 w-full bg-gray-300">
                    {imagem_capa_url ? (
                        <Image
                            src={imagem_capa_url}
                            alt={`Imagem do serviço ${nome}`}
                            fill
                            unoptimized
                            priority
                            className="object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-gray-200" />
                    )}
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

                <div className="px-6 py-5">
                    {/* Preço + Avaliação */}
                    <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center text-amber-600 font-bold text-lg">
                            <CreditCard size={20} className="mr-2" />
                            {faixaPreco}
                        </div>
                        <div className="flex flex-col items-end">
                            <div className="flex text-yellow-400 mb-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        size={14}
                                        strokeWidth={1.5}
                                        fill={
                                            i < Math.round(avaliacao)
                                                ? 'currentColor'
                                                : 'none'
                                        }
                                    />
                                ))}
                            </div>
                            <span className="text-[10px] text-gray-500 font-medium">
                                {avaliacao.toFixed(1)} ({totalAvaliacoes}{' '}
                                avaliações)
                            </span>
                        </div>
                    </div>

                    {/* Localização */}
                    <div className="flex items-center text-sm text-gray-600 mb-6">
                        <MapPin size={16} className="mr-1.5 shrink-0" />
                        {localizacao}
                    </div>

                    {/* Card parceiro */}
                    <button
                        type="button"
                        onClick={onVerPerfilParceiro}
                        className="w-full border border-gray-100 bg-gray-50 rounded-xl p-3 flex items-center justify-between hover:bg-gray-100 transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 relative">
                                <ImagemUsuario
                                    role="PARCEIRO"
                                    type="SMALL"
                                    username={parceiro.username}
                                    fotoPerfil={parceiro.foto_perfil}
                                />
                            </div>
                            <span className="font-semibold text-gray-900 text-sm">
                                {parceiro.username}
                            </span>
                        </div>
                        <ChevronRight size={16} className="text-gray-400" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-100 px-6">
                    {ABAS_SERVICO.map((aba) => (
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
                    <DadosGeraisServico
                        descricao={descricao}
                        capacidadeMaxima={capacidade_maxima}
                        tags={tags}
                        dataAtualizacao={data_admissao}
                        ativo={ativo}
                    />
                ) : (
                    <TabelaHorarios horarios={horarios_funcionamento} />
                )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100 bg-white">
                <Button
                    className="w-full bg-white border border-gray-300 text-gray-900 font-semibold py-3.5 rounded-xl hover:bg-gray-50 transition-colors shadow-sm text-sm"
                    onClick={onVerPerfilParceiro}
                    type="button"
                >
                    Ver perfil do parceiro
                </Button>
            </div>
        </>
    );
}