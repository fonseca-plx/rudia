'use client';

import { AtualizarAtributo } from '@/contexts/ContextoViagemPersonalizada/types';
import { ServicoGET } from '@/types/servico';
import { ViagemPOST } from '@/types/viagem';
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
import Image from 'next/image';
import { BusFront, FerrisWheel, Hotel, MapPin, Utensils } from 'lucide-react';
import { formatarPreco, montarEndereco } from '@/lib/utils/formatacao';
import { EstrelasAvaliacao } from '@/components/common/EstrelasAvaliacao/EstrelasAvaliacao';
import { TagGET } from '@/types/categoria';
import CardAvaliacao from './CardAvaliacao';
import { avaliacoes } from '@/lib/utils/dados/DadosMocados';

interface ModalCardServicoProps {
    servico: ServicoGET | null;
    viagem: ViagemPOST;
    atualizarAtributo: AtualizarAtributo;
    onClose: () => void;
}

export default function ModalCardServico({
    servico,
    viagem,
    atualizarAtributo,
    onClose,
}: ModalCardServicoProps) {
    if (!servico) return null;

    const selecionarServico = (idServico: number) => {
        switch (servico.categoria.nome) {
            case 'Hospedagem':
                atualizarAtributo(
                    'hospedagem',
                    viagem.hospedagem === idServico ? null : idServico,
                );
                break;
            case 'Lazer':
                atualizarAtributo(
                    'lazer',
                    viagem.lazer.includes(idServico)
                        ? viagem.lazer.filter((id) => id !== idServico)
                        : [...viagem.lazer, idServico],
                );
                break;
            case 'Alimentação':
                atualizarAtributo(
                    'alimentacao',
                    viagem.alimentacao.includes(idServico)
                        ? viagem.alimentacao.filter((id) => id !== idServico)
                        : [...viagem.alimentacao, idServico],
                );
                break;
            case 'Transporte':
                atualizarAtributo(
                    'transporte',
                    viagem.transporte === idServico ? null : idServico,
                );
            default:
                break;
        }
    };

    const estaSelecionado = () => {
        switch (servico.categoria.nome) {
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
        switch (servico.categoria.nome) {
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

    const listarTags = (tags: TagGET[]) =>
        tags.map((tag) => (
            <Tooltip key={tag.id}>
                <TooltipTrigger asChild>
                    <li className="bg-zinc-100 p-1.5 text-xs rounded-lg cursor-pointer">
                        {tag.nome}
                    </li>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{tag.descricao}</p>
                </TooltipContent>
            </Tooltip>
        ));

    return (
        <Dialog open={!!servico} onOpenChange={onClose}>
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
                                    src={servico.imagem_capa}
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
                                    {EstrelasAvaliacao(servico.avaliacao_geral)}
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
                                        variant="outline"
                                        type="button"
                                        size="sm"
                                        className="text-xs cursor-pointer"
                                        style={{
                                            color: estaSelecionado()
                                                ? '#1D632E'
                                                : '#E56C00',
                                            border: `2px solid ${
                                                estaSelecionado()
                                                    ? '#1D632E'
                                                    : '#E56C00'
                                            }`,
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
                                    Avaliações ({servico.total_avaliacoes})
                                </h2>
                                {/* CARDS DE AVALIAÇÃO LIMITADOS E SEM ANIMAÇÃO DE SCROLL INFINITO */}
                                <div className='flex gap-3'>
                                    { avaliacoes.slice(0, 3).map((avaliacao) => (
                                        <CardAvaliacao
                                            key={avaliacao.id}
                                            avaliacao={avaliacao}
                                        />
                                    ))}
                                </div>
                                <div className='flex justify-end mt-4'>
                                    <Button variant='default' size='sm' className='bg-amber-600 text-white hover:bg-amber-600 cursor-pointer'>Ver Mais</Button>
                                </div>
                            </section>
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
