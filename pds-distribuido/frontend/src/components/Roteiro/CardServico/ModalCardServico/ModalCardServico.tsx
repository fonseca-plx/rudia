'use client'

import "./ModalCardServico.css"

import Image from "next/image";
import { MapPin, Bed, Drama, ForkKnife, BusFront } from "lucide-react";
import { JSX } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import CardAvaliacao from "./CardAvaliacao";
import { Avaliacao, CategoriaNome, Servico, Tag } from "@/lib/utils/InterfacesRequisicao";
import { Estrelas } from "@/lib/utils/EstrelasAvaliacao";
import { montarEndereco } from "@/lib/utils/MontarEndereco";
import { formatarPreco } from "@/lib/utils/FormatarPreco";

interface ModalCardProps {
    servico: Servico | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function ModalCardServico({ servico, open, onOpenChange }: ModalCardProps) {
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

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="modal">
                <DialogHeader className="flex flex-row gap-4">
                    <figure className="relative w-[200px]">
                        <Image
                            src={servico.imagem_capa}
                            alt={`Imagem do Serviço ${servico.nome}`}
                            fill
                            className="object-cover rounded-2xl"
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
                            <Button variant="outline" type="button" size="sm" className="text-[12px] botao-selecao cursor-pointer">Selecionar</Button>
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
                        <h2 className="text-lg font-bold">Avaliações ({servico.avaliacoes ? servico.avaliacoes.length : 0})</h2>
                        { servico.avaliacoes &&
                            <div className={`flex ${servico.avaliacoes.length > 2 && "animate-scroll-x hover:paused"}`}>
                                {duplicarAvaliacoesParaAnimacao(servico.avaliacoes).map((avalicao, index) => {
                                    return <CardAvaliacao key={index} avaliacao={avalicao}/>
                                })}
                            </div>
                        }
                    </section>
                </div>
            </DialogContent>
        </Dialog>
    )
}