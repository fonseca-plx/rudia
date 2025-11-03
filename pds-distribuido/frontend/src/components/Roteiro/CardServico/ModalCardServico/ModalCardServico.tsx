'use client'

import "./ModalCardServico.css"

import Image from "next/image";
import { MapPin, Bed, Drama, ForkKnife, BusFront } from "lucide-react";
import { JSX } from "react";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import CardAvaliacao from "./CardAvaliacao";

import { Avaliacao, CategoriaNome, Etapa2, ServicoModal, Tag } from "@/lib/utils/interfacesRequisicao";
import { Estrelas } from "@/lib/utils/estrelasAvaliacao";
import { montarEndereco } from "@/lib/utils/montarEndereco";
import { formatarPreco } from "@/lib/utils/formatarPreco";
import { servicoEstaSelecionado } from "@/lib/utils/servicoUtils";

import { SetAtributo } from "@/app/roteiro/context/types";
import { Spinner } from "@/components/ui/spinner";
import { DialogClose } from "@radix-ui/react-dialog";

interface ModalCardProps {
  etapa2: Etapa2;
  setAtributo: SetAtributo;
  subEtapaAtual: CategoriaNome | null;
  servico: ServicoModal | null;
  loading: boolean;
  error: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ModalCardServico({ 
  etapa2, 
  setAtributo, 
  subEtapaAtual, 
  servico, 
  loading,
  error,
  open, 
  onOpenChange 
}: ModalCardProps) {
    if(!servico) return;

    const listarTags = (tags: Tag[]) =>
        tags.map(tag => (
            <Tooltip key={tag.id}>
            <TooltipTrigger asChild>
                <li className="bg-zinc-100 p-1.5 text-[12px] rounded-lg cursor-pointer">{tag.nome}</li>
            </TooltipTrigger>
            <TooltipContent>
                <p>{tag.descricao}</p>
            </TooltipContent>
            </Tooltip>
        ));

    const iconesServico: Record<CategoriaNome, JSX.Element> = {
        "Hospedagem": <Bed size={20} />,
        "Lazer": <Drama size={20} />,
        "Alimentação": <ForkKnife size={20} />,
        "Transporte": <BusFront size={20} />, 
    }

    const duplicarAvaliacoesParaAnimacao = (avaliacoes: Avaliacao[] | undefined) => {
        if (!avaliacoes) return [];
        return avaliacoes.length > 2 ? [...avaliacoes, ...avaliacoes] : [...avaliacoes];
    }

    const toggleServicos = (id: number) => {
        if (!servico) return;

        const categoria = servico.categoria.nome;

        const novaEtapa2 = { ...etapa2 };

        switch (categoria) {
            case "Hospedagem":
                setAtributo("etapa2", "hospedagem", 
                    novaEtapa2.hospedagem = 
                        etapa2.hospedagem === id ? null : id
                );

                break;

            case "Transporte":
                setAtributo("etapa2", "transporte", 
                    novaEtapa2.transporte = 
                        etapa2.transporte === id ? null : id
                );

                break;

            case "Lazer":
                setAtributo("etapa2", "lazer", 
                    novaEtapa2.lazer = etapa2.lazer.includes(id)
                        ? etapa2.lazer.filter(s => s !== id)
                        : [...etapa2.lazer, id]
                );

                break;

            case "Alimentação":
                setAtributo("etapa2", "alimentacao", 
                    novaEtapa2.alimentacao = etapa2.alimentacao.includes(id)
                        ? etapa2.alimentacao.filter(s => s !== id)
                        : [...etapa2.alimentacao, id]
                );

                break;

            default:
                console.warn("Categoria não reconhecida: ", categoria);
                return;
        }
    };
    
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="modal">
                {loading ? (
                    <div className="flex items-center justify-center p-8">
                        <Spinner className="w-8 h-8 text-amber-500" />
                    </div>
                    ) : error ? (
                    <div className="p-4 text-center">
                        <p className="text-red-500">{error}</p>
                    </div>
                    ) : !servico ? (
                    <div className="p-4 text-center">
                        <p className="text-gray-500">Nenhuma informação disponível</p>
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
                                <DialogTitle className="flex items-center gap-3">
                                    <p className="text-2xl">{servico.nome}</p>
                                    <p className="text-sm font-normal">{servico.categoria.nome}</p>
                                </DialogTitle>

                                <p className="flex gap-1 text-sm">
                                    <MapPin size={20}/>
                                    { montarEndereco(servico) }
                                </p>

                                <p className="flex my-3 gap-0.5">
                                    {Estrelas(servico.avaliacao_geral)}
                                </p>

                                <ul className="flex items-center gap-2">
                                    {listarTags(servico.tags)}
                                </ul>

                                <div className="flex items-center my-3 gap-2">
                                    <p className="text-2xl font-bold">{formatarPreco(servico.preco_medio)}</p>
                                    <p className="text-[12px]">Preço Médio</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Button 
                                        onClick={() => toggleServicos(servico.id)} 
                                        variant="outline" 
                                        type="button" 
                                        size="sm" 
                                        className="text-[12px] cursor-pointer"
                                        style={{ 
                                            color: !servicoEstaSelecionado(etapa2, subEtapaAtual, servico) ? "#E56C00" : "#1D632E",
                                            border: `1px solid ${!servicoEstaSelecionado(etapa2, subEtapaAtual, servico) ? "#E56C00" : "#1D632E"}`
                                        }}
                                    >
                                        { !servicoEstaSelecionado(etapa2, subEtapaAtual, servico) ? (
                                                <>
                                                    Selecionar
                                                </>
                                            ) : (
                                                <>
                                                    Selecionado
                                                </>
                                            )
                                        }
                                    </Button>
                                    <Button variant="outline" size="icon-sm" className="botao-categoria cursor-pointer">
                                        {iconesServico[servico.categoria.nome] || null}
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
                                <h2 className="text-lg font-bold">Avaliações ({servico.total_avaliacoes})</h2>
                                { servico.avaliacoes &&
                                    <div className={`flex ${servico.avaliacoes.length > 2 && "animate-scroll-x hover:paused"}`}>
                                        {duplicarAvaliacoesParaAnimacao(servico.avaliacoes).map((avalicao, index) => {
                                            return <CardAvaliacao key={index} avaliacao={avalicao}/>
                                        })}
                                    </div>
                                }
                            </section>
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>
    )
}