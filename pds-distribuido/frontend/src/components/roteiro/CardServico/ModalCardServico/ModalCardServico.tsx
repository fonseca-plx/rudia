'use client';

import './ModalCardServico.css';

import Image from 'next/image';
import { MapPin } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import CardAvaliacao from './CardAvaliacao';
import {
    Avaliacao,
    CategoriaNome,
    Etapa2,
    ServicoModal,
    Tag,
} from '@/types/InterfacesRequisicao';
import { Estrelas } from '@/lib/utils/estrelasAvaliacao';
import { servicoEstaSelecionado } from '@/lib/utils/servicoUtils';
import { SetAtributo } from '@/app/roteiro/context/types';
import { Spinner } from '@/components/ui/spinner';
import { formatarPreco, montarEndereco } from '@/lib/utils/formatacao';
import { useFetchServicoModal } from '@/hooks/useServicoModal';
import { subEtapas } from '@/app/roteiro/context/subEtapas';

interface ModalCardProps {
    etapa2: Etapa2;
    setAtributo: SetAtributo;
    subEtapaAtual: CategoriaNome | null;
    idServico: number | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function ModalCardServico({
    etapa2,
    setAtributo,
    subEtapaAtual,
    idServico,
    open,
    onOpenChange,
}: ModalCardProps) {
    if (!idServico) return null;

    const { servico, loading } = useFetchServicoModal(idServico);

    const listarTags = (tags: Tag[]) =>
        tags.map((tag) => (
            <Tooltip key={tag.id}>
                <TooltipTrigger asChild>
                    <li className="bg-zinc-100 p-1.5 text-[12px] rounded-lg cursor-pointer">
                        {tag.nome}
                    </li>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{tag.descricao}</p>
                </TooltipContent>
            </Tooltip>
        ));

    const duplicarAvaliacoesParaAnimacao = (avaliacoes?: Avaliacao[]) =>
        !avaliacoes
            ? []
            : avaliacoes.length > 2
            ? [...avaliacoes, ...avaliacoes]
            : avaliacoes;

    const toggleServicos = (id: number) => {
        if (!servico) return;
        const categoria = servico.categoria.nome as CategoriaNome;

        const atualizar = <K extends keyof Etapa2>(
            chave: K,
            novoValor: Etapa2[K],
        ) => setAtributo('etapa2', chave, novoValor);

        switch (categoria) {
            case 'Hospedagem':
                atualizar('hospedagem', etapa2.hospedagem === id ? null : id);
                break;

            case 'Transporte':
                atualizar('transporte', etapa2.transporte === id ? null : id);
                break;

            case 'Lazer':
                atualizar(
                    'lazer',
                    etapa2.lazer.includes(id)
                        ? etapa2.lazer.filter((s) => s !== id)
                        : [...etapa2.lazer, id],
                );
                break;

            case 'Alimentação':
                atualizar(
                    'alimentacao',
                    etapa2.alimentacao.includes(id)
                        ? etapa2.alimentacao.filter((s) => s !== id)
                        : [...etapa2.alimentacao, id],
                );
                break;

            default:
                console.warn('Categoria não reconhecida:', categoria);
        }
    };

    const estaSelecionado = servicoEstaSelecionado(
        etapa2,
        subEtapaAtual,
        servico,
    );

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="modal">
                {loading ? (
                    <div className="flex items-center justify-center w-full h-full">
                        <DialogTitle className="hidden">
                            Carregando serviço...
                        </DialogTitle>
                        <Spinner className="w-8 h-8 text-amber-500" />
                    </div>
                ) : !servico ? (
                    <div className="flex items-center justify-center w-full h-full">
                        <DialogTitle className="hidden">
                            Serviço não encontrado
                        </DialogTitle>
                        <p className="text-gray-500">
                            Nenhuma informação disponível
                        </p>
                    </div>
                ) : (
                    <>
                        <DialogHeader className="flex flex-row gap-4">
                            <figure className="relative w-[200px]">
                                <Image
                                    src={servico.imagem_capa}
                                    alt={`Imagem do Serviço ${servico.nome}`}
                                    fill
                                    unoptimized
                                    className="object-cover rounded-2xl"
                                    sizes="220px"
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
                                    <MapPin size={20} />
                                    {montarEndereco(servico)}
                                </p>

                                <p className="flex my-3 gap-0.5">
                                    {Estrelas(servico.avaliacao_geral)}
                                </p>

                                <ul className="flex items-center gap-2">
                                    {listarTags(servico.tags)}
                                </ul>

                                <div className="flex items-center my-3 gap-2">
                                    <p className="text-2xl font-bold">
                                        {formatarPreco(servico.preco_medio)}
                                    </p>
                                    <p className="text-[12px]">Preço Médio</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Button
                                        onClick={() =>
                                            toggleServicos(servico.id)
                                        }
                                        variant="outline"
                                        type="button"
                                        size="sm"
                                        className="text-[12px] cursor-pointer"
                                        style={{
                                            color: estaSelecionado
                                                ? '#1D632E'
                                                : '#E56C00',
                                            border: `2px solid ${
                                                estaSelecionado
                                                    ? '#1D632E'
                                                    : '#E56C00'
                                            }`,
                                        }}
                                    >
                                        {estaSelecionado ? (
                                            <>Selecionado</>
                                        ) : (
                                            <>Selecionar</>
                                        )}
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="icon-sm"
                                        className="text-blue-950 border-2 border-blue-950 cursor-pointer"
                                    >
                                        {subEtapas.find(
                                            (subEtapa) =>
                                                subEtapa.nome ===
                                                servico.categoria.nome,
                                        )?.icone || null}
                                    </Button>
                                </div>
                            </div>
                        </DialogHeader>

                        <div className="space-y-4 w-[695px] h-[400px] overflow-x-hidden">
                            <section className="space-y-1.5">
                                <h2 className="text-lg font-bold">Descrição</h2>
                                <p className="text-sm">{servico.descricao}</p>
                            </section>

                            <section className="w-screen space-y-2.5">
                                <h2 className="text-lg font-bold">
                                    Avaliações ({servico.total_avaliacoes})
                                </h2>
                                {servico.avaliacoes && (
                                    <div
                                        className={`flex ${
                                            servico.avaliacoes.length > 2 &&
                                            'animate-scroll-x hover:paused'
                                        }`}
                                    >
                                        {duplicarAvaliacoesParaAnimacao(
                                            servico.avaliacoes,
                                        ).map((avalicao, index) => {
                                            return (
                                                <CardAvaliacao
                                                    key={index}
                                                    avaliacao={avalicao}
                                                />
                                            );
                                        })}
                                    </div>
                                )}
                            </section>
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
