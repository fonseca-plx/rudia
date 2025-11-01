'use client'

import RoteiroEtapa1 from "@/components/Roteiro/Etapa1/Etapa1";
import BarraProgresso from "@/components/Roteiro/BarraProgresso/BarraProgresso";
import BarraPesquisaServicos from "@/components/Roteiro/BarraPesquisaServicos/BarraPesquisaServicos";
import FiltroServico from "@/components/Roteiro/FiltroServico/FiltroServico";
import { CardServico } from "@/components/Roteiro/CardServico/CardServico";
import ModalCardServico from "@/components/Roteiro/CardServico/ModalCardServico/ModalCardServico";

import { useRoteiro } from "./context/RoteiroContext";
import { SubEtapaType } from "./context/types";

import { useEffect, useState } from "react";
import { BusFront, Bed, Drama, ForkKnife } from "lucide-react";

import { servicosMocados } from "@/lib/utils/dadosMocados";
import { Servico } from "@/lib/utils/interfacesRequisicao";

export const subEtapas: SubEtapaType[] = [
  { nome: "Hospedagem", icone: <Bed className="w-4 h-4" />, cor: "#D7D5F0", corCheck: "#A9A5E0" },
  { nome: "Lazer", icone: <Drama className="w-4 h-4" />, cor: "#FFF5CC", corCheck: "#FFE066" },
  { nome: "Alimentação", icone: <ForkKnife className="w-4 h-4" />, cor: "#FBD7B6", corCheck: "#F5A76C" },
  { nome: "Transporte", icone: <BusFront className="w-4 h-4" />, cor: "#D8F3DF", corCheck: "#9EE1B3" },
];

export default function PaginaRoteiroPersonalizado() {
    const { state, setAtributo, setEtapaAtual } = useRoteiro();
    const [ servicoSelecionado, setServicoSelecionado ] = useState<Servico | null>(null);
    const [ servicos, setServicos ] = useState<Servico[] | null>(null);

    return (
      <>
        {/* ETAPA 1 */}
        <RoteiroEtapa1 
          etapa1={state.roteiro.etapa1} 
          setAtributo={setAtributo} 
          proximaEtapa={setEtapaAtual}
        />
        
        {/* ETAPA 2 */}
        <BarraProgresso
          state={state}
          proximaEtapa={setEtapaAtual} 
          subEtapas={subEtapas}
        />

        <div className="max-w-max flex flex-col gap-3 md:gap-1 md:flex-row items-center justify-center">
          <BarraPesquisaServicos />
          <FiltroServico />
        </div>

        <div className="flex items-center justify-center gap-5"> 
          <div className="flex flex-wrap justify-start items-center w-[220px] md:w-[460px] lg:w-[700px] gap-5">
              {servicosMocados
                .filter(servico => servico.categoria.nome === state.progresso.subEtapaAtual)
                .map(servico => {
                return <CardServico
                  key={servico.id}
                  etapa2={state.roteiro.etapa2}
                  subEtapas={subEtapas}
                  servico={servico}
                  onClick={() => setServicoSelecionado(servico)}
                />
              })}
          </div>

          {servicoSelecionado && (
            <ModalCardServico
              etapa2={state.roteiro.etapa2}
              setAtributo={setAtributo}
              servico={servicoSelecionado}
              open={!!servicoSelecionado}
              onOpenChange={() => setServicoSelecionado(null)}
            />
          )}
        </div>
      </>
    )
}