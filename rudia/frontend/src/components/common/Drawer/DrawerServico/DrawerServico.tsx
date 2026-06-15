import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useServicoPorId } from '@/hooks/useServicosPorId';
import { Spinner } from '@/components/ui/spinner';
import {
    formatarData,
    formatarFaixaPreco,
    formatarLocalizacao,
} from '@/lib/formatacao';
import DadosGeraisServico from './DadosGerais';
import Horarios from './Horarios';
import { X } from 'lucide-react';
import { ImagemUsuario } from '../../ImagemUsuario/ImagemUsuario';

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

    const [tab, setTab] = useState<1 | 2>(1);

    if (carregando)
        return (
            <div className="flex justify-center items-center h-full">
                <Spinner className="text-amber-600 size-16" />
            </div>
        );

    if (erro || !servico)
        return (
            <div className="flex justify-center items-center h-full">
                <Button
                    variant={'destructive'}
                    className="text-white cursor-pointer"
                    onClick={onClose}
                >
                    <X className="size-6" /> Erro ao buscar o serviço!
                </Button>
            </div>
        );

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

    const secaoBaseClass = 'flex-1 pb-3 text-sm font-semibold';
    const secaoAtivadaClass = `${secaoBaseClass} text-amber-600 border-b-2 border-amber-600`;
    const secaoDesativadaClass = `${secaoBaseClass} flex-1 pb-3 text-sm font-semibold text-gray-500 hover:text-gray-800 transition-colors`;

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300"
                onClick={onClose}
            />

            {/* Drawer lateral */}
            <aside className="fixed top-0 right-0 w-full sm:w-[600px] h-full bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 rounded-l-2xl sm:rounded-l-3xl overflow-hidden animate-slide-in">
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
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                            </svg>
                        </button>
                        <h2 className="absolute bottom-4 left-6 text-3xl font-bold text-white tracking-wide">
                            {nome}
                        </h2>
                    </div>

                    <div className="px-6 py-5">
                        {/* Preço + Avaliação */}
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center text-[#E56C00] font-bold text-lg">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="mr-2"
                                >
                                    <rect
                                        width="20"
                                        height="14"
                                        x="2"
                                        y="5"
                                        rx="2"
                                    />
                                    <line x1="2" x2="22" y1="10" y2="10" />
                                </svg>
                                {faixaPreco}
                            </div>
                            <div className="flex flex-col items-end">
                                <div className="flex text-yellow-400 mb-0.5">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <svg
                                            key={i}
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill={
                                                i < Math.round(avaliacao)
                                                    ? 'currentColor'
                                                    : 'none'
                                            }
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                        >
                                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                        </svg>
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
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="mr-1.5 shrink-0"
                            >
                                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            {localizacao}
                        </div>

                        {/* Card parceiro */}
                        <button
                            type="button"
                            onClick={onVerPerfilParceiro}
                            className="w-full border border-gray-100 bg-gray-50 rounded-xl p-3 flex items-center justify-between hover:bg-gray-100 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <div className='w-10 h-10 relative'>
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
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-gray-400"
                            >
                                <path d="m9 18 6-6-6-6" />
                            </svg>
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-gray-100 px-6">
                        <button
                            type="button"
                            className={
                                tab === 1
                                    ? secaoAtivadaClass
                                    : secaoDesativadaClass
                            }
                            onClick={() => setTab(1)}
                        >
                            Visão geral
                        </button>
                        <button
                            type="button"
                            className={
                                tab === 2
                                    ? secaoAtivadaClass
                                    : secaoDesativadaClass
                            }
                            onClick={() => setTab(2)}
                        >
                            Horários
                        </button>
                    </div>

                    {tab === 1 ? (
                        <DadosGeraisServico
                            descricao={descricao}
                            capacidadeMaxima={capacidade_maxima}
                            tags={tags}
                            dataAtualizacao={data_admissao}
                            ativo={ativo}
                        />
                    ) : (
                        <Horarios horarios={horarios_funcionamento} />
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
            </aside>
        </>
    );
}
