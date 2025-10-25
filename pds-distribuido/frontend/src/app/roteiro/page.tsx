'use client'

import { Categoria, Servico } from "@/components/utils/interfaces";
import { servicosMocados } from "@/components/utils/dadosMocados";
import { useState } from "react";
import FiltroGeral from "@/components/Roteiro/FiltroGeral/FiltroGeral";
import BarraProgresso from "@/components/Roteiro/BarraProgresso/BarraProgresso";
import BarraPesquisaServicos from "@/components/Roteiro/BarraPesquisaServicos/BarraPesquisaServicos"
import FiltroServico from "@/components/Roteiro/FiltroServico/FiltroServico"
import { CardServico } from "@/components/Roteiro/CardServico/CardServico"
import ModalCardServico from "@/components/Roteiro/CardServico/ModalCardServico/ModalCardServico"
import { BusFront, Bed, Drama, ForkKnife } from "lucide-react"

export interface Etapa extends Categoria {
  icon?: React.ReactNode;
  cor?: string;
  estado?: "Concluida" | "Atual" | "A Concluir";
}

const etapas: Etapa[] = [
  { id: 1, nome: "Hospedagem", icon: <Bed className="w-4 h-4" />, cor: "#D7D5F0", estado: "A Concluir"},
  { id: 2, nome: "Lazer", icon: <Drama className="w-4 h-4" />, cor: "#FFF5CC", estado: "A Concluir" },
  { id: 3, nome: "Alimentação", icon: <ForkKnife className="w-4 h-4" />, cor: "#FBD7B6", estado:"A Concluir" },
  { id: 4, nome: "Transporte", icon: <BusFront className="w-4 h-4" />, cor: "#D8F3DF", estado: "A Concluir" },
];

export default function Roteiro() {
  const [servicos, setServicos] = useState<Servico[]>(servicosMocados);

  const [modalAberto, setModalAberto] = useState<boolean>(false);
  const [servicoSelecionado, setServicoSelecionado] = useState<Servico | null>(null);
  
  const [etapaAtual, setEtapaAtual] = useState<Etapa | null>(null);

  const eventoClick = (servico: Servico) => {
    setServicoSelecionado(servico);
    setModalAberto(true);
  }

  const proximaEtapa = () => {
    setEtapaAtual(etapas[0]);
  }

  return (
    <main className="flex flex-col items-center justify-center m-6 p-6 space-y-8">

      <FiltroGeral proximaEtapa={proximaEtapa} />
      <BarraProgresso 
        etapas={etapas} 
        etapaAtual={etapaAtual} 
        setEtapaAtual={setEtapaAtual}
      />

      <div className="max-w-max flex flex-col gap-3 md:gap-1 md:flex-row items-center justify-center">
        <BarraPesquisaServicos />
        <FiltroServico />
      </div>

      <div className="flex items-center justify-center gap-5">            
            <div className="flex flex-wrap justify-start items-center w-[220px] md:w-[460px] lg:w-[700px] gap-5">
                { servicos.map(servico => {
                    return (etapaAtual && servico.categoria.nome === etapaAtual.nome) && <CardServico 
                      key={servico.id} 
                      servico={servico}
                      onClick={eventoClick}
                    />
                  })
                }
            </div>
        </div>

        { modalAberto && (
            <ModalCardServico
                servico={servicoSelecionado}
                open={modalAberto}
                onOpenChange={setModalAberto}
            /> 
        )}
    </main>
  );
}