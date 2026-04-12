'use client';

import {
    AtualizarAtributo,
    AtualizarValorTotal,
} from '@/contexts/ContextoViagemPersonalizada/types';
import { ViagemPOST } from '@/types/viagem';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipTrigger } from '@/components/ui/tooltip';
import Image from 'next/image';
import { BusFront, FerrisWheel, Hotel, MapPin, Utensils } from 'lucide-react';
import { formatarPreco, montarEndereco } from '@/lib/formatacao';
import { EstrelasAvaliacao } from '@/components/common/EstrelasAvaliacao/EstrelasAvaliacao';
import CardAvaliacao from './CardAvaliacao';
import { avaliacoes } from '@/lib/utils/dados/DadosMocados';
import { useServicoPorId } from '@/hooks/useServicosPorId';
import { useEffect, useState } from 'react';
import { AvaliacaoServico } from '@/types/geral';

interface ModalCardServicoProps {
    servicoId: number | null;
    viagem: ViagemPOST;
    valor_total: number;
    atualizarAtributo: AtualizarAtributo;
    atualizarValorTotal: AtualizarValorTotal;
    onClose: () => void;
}

export default function ModalCardServico({
    servicoId,
    viagem,
    valor_total,
    atualizarAtributo,
    atualizarValorTotal,
    onClose,
}: ModalCardServicoProps) {
    const { servico } = useServicoPorId(servicoId);

    const [avaliacoes, setAvaliacoes] = useState<AvaliacaoServico[]>([]);
    const [carregandoAvaliacoes, setCarregandoAvaliacoes] = useState(true);
    const [erroAvaliacoes, setErroAvaliacoes] = useState<string | null>(null);

    // FORMA NÃO RECOMENDADA, REALIZAR O FETCH DIRETO NO COMPONENTE
    useEffect(() => {
        if (!servicoId || !servico) return;

        async function carregarAvaliacoes() {
            try {
                setCarregandoAvaliacoes(true);
                setErroAvaliacoes(null);
                setAvaliacoes([]);

                const reposta = await fetch(servico?.links.avaliacoes || '');
                const dados = await reposta.json();
                setAvaliacoes(dados.avaliacoes as AvaliacaoServico[]);
            } catch {
                setErroAvaliacoes('Erro ao carregar avaliações.');
            } finally {
                setCarregandoAvaliacoes(false);
            }
        }

        carregarAvaliacoes();
    }, [servicoId, servico]);

    const selecionarServico = (idServico: number) => {
        switch (servico?.categoria.nome) {
            case 'Hospedagem':
                atualizarAtributo(
                    'hospedagem',
                    viagem.hospedagem === idServico ? null : idServico,
                );
                atualizarValorTotal(
                    viagem.hospedagem === idServico
                        ? valor_total - (servico?.preco_medio || 0)
                        : valor_total + (servico?.preco_medio || 0),
                );
                break;
            case 'Lazer':
                atualizarAtributo(
                    'lazer',
                    viagem.lazer.includes(idServico)
                        ? viagem.lazer.filter((id) => id !== idServico)
                        : [...viagem.lazer, idServico],
                );
                atualizarValorTotal(
                    viagem.lazer.includes(idServico)
                        ? valor_total - (servico?.preco_medio || 0)
                        : valor_total + (servico?.preco_medio || 0),
                );
                break;
            case 'Alimentação':
                atualizarAtributo(
                    'alimentacao',
                    viagem.alimentacao.includes(idServico)
                        ? viagem.alimentacao.filter((id) => id !== idServico)
                        : [...viagem.alimentacao, idServico],
                );
                atualizarValorTotal(
                    viagem.alimentacao.includes(idServico)
                        ? valor_total - (servico?.preco_medio || 0)
                        : valor_total + (servico?.preco_medio || 0),
                );
                break;
            case 'Transporte':
                atualizarAtributo(
                    'transporte',
                    viagem.transporte === idServico ? null : idServico,
                );
                atualizarValorTotal(
                    viagem.transporte === idServico
                        ? valor_total - (servico?.preco_medio || 0)
                        : valor_total + (servico?.preco_medio || 0),
                );
            default:
                break;
        }
    };

    const estaSelecionado = () => {
        switch (servico?.categoria.nome) {
            case 'Hospedagem':
                return viagem.hospedagem === servico.id;
            case 'Lazer':
                return viagem.lazer.includes(servico.id);
            case 'Alimentação':
                return viagem.alimentacao.includes(servico.id);
            case 'Transporte':
                return viagem.transporte === servico.id;
            default:
                return false;
        }
    };

    const categoriaServico = () => {
        switch (servico?.categoria.nome) {
            case 'Hospedagem':
                return <Hotel />;
            case 'Lazer':
                return <FerrisWheel />;
            case 'Alimentação':
                return <Utensils />;
            case 'Transporte':
                return <BusFront />;
            default:
                return null;
        }
    };

    const listarTags = (tags: { id: number; nome: string }[]) =>
        tags.map((tag) => (
            <Tooltip key={tag.id}>
                <TooltipTrigger asChild>
                    <li className="bg-zinc-100 p-1.5 text-xs rounded-lg cursor-pointer">
                        {tag.nome}
                    </li>
                </TooltipTrigger>
                {/* <TooltipContent>
                    <p>{tag.descricao}</p>
                </TooltipContent> */}
            </Tooltip>
        ));

    return (
        <Dialog open={!!servicoId} onOpenChange={onClose}>
            <DialogContent className="modal">
                {!servico ? (
                    <div className="flex items-center justify-center w-full h-full">
                        <DialogTitle className="hidden">
                            Serviço não encontrado
                        </DialogTitle>
                        <p className="text-muted-foreground text-lg">
                            Nenhuma informação disponível
                        </p>
                    </div>
                ) : (
                    <>
                        <DialogHeader className="flex-row gap-4">
                            <figure className="relative w-[200px]">
                                <Image
                                    src={servico.imagem_capa_url}
                                    alt={`Imagem do Serviço ${servico.nome}`}
                                    fill
                                    unoptimized
                                    priority
                                    className="object-cover"
                                />
                            </figure>

                            <div className="space-y-2">
                                <div className="flex items-center gap-3">
                                    <DialogTitle className="text-2xl">
                                        {servico.nome}
                                    </DialogTitle>
                                    <p className="text-sm font-normal">
                                        {servico.categoria.nome}
                                    </p>
                                </div>

                                <p className="flex gap-1 text-sm">
                                    <MapPin className="size-5" />
                                    {montarEndereco(servico)}
                                </p>

                                <p className="flex my-3 gap-0.5">
                                    {EstrelasAvaliacao(
                                        servico.avaliacoes_resumo.media_geral,
                                    )}
                                </p>

                                <ul className="flex items-center gap-2">
                                    {listarTags(servico.tags)}
                                </ul>

                                <div className="flex items-center my-3 gap-2">
                                    <p className="text-2xl font-bold">
                                        {formatarPreco(servico.preco_medio)}
                                    </p>
                                    <p className="text-xs">Preço Médio</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Button
                                        onClick={() =>
                                            selecionarServico(servico.id)
                                        }
                                        variant="default"
                                        type="button"
                                        size="sm"
                                        className="text-xs text-white cursor-pointer border-0"
                                        style={{
                                            backgroundColor: estaSelecionado()
                                                ? '#1D632E'
                                                : '#E56C00',
                                        }}
                                    >
                                        {estaSelecionado() ? (
                                            <>Selecionado</>
                                        ) : (
                                            <>Selecionar</>
                                        )}
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="icon-sm"
                                        className="text-indigo-900 border-2 border-indigo-900 cursor-pointer"
                                    >
                                        {categoriaServico()}
                                    </Button>
                                </div>
                            </div>
                        </DialogHeader>

                        <div className="space-y-4">
                            <section className="space-y-1.5">
                                <h2 className="text-lg font-bold">Descrição</h2>
                                <p className="text-sm">{servico.descricao}</p>
                            </section>
                            <section className="space-y-2.5">
                                <h2 className="text-lg font-bold">
                                    Avaliações (
                                    {servico.avaliacoes_resumo.total})
                                </h2>
                                {/* CARDS DE AVALIAÇÃO LIMITADOS E SEM ANIMAÇÃO DE SCROLL INFINITO */}
                                <div className="flex gap-3">
                                    {avaliacoes.slice(0, 3).map((avaliacao) => (
                                        <CardAvaliacao
                                            key={avaliacao.id}
                                            avaliacao={avaliacao}
                                        />
                                    ))}
                                </div>
                                <div
                                    className={`flex justify-end mt-4 ${avaliacoes.length <= 3 ? 'hidden' : ''}`}
                                >
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="border-amber-600 text-amber-600 hover:border-amber-600 hover:text-amber-600 cursor-pointer"
                                    >
                                        Ver Mais
                                    </Button>
                                </div>
                            </section>
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
