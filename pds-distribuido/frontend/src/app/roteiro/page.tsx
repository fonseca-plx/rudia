'use client'

import RoteiroEtapa1 from "@/components/Roteiro/Etapa1/Etapa1";
import BarraProgresso from "@/components/Roteiro/BarraProgresso/BarraProgresso";
import BarraPesquisaServicos from "@/components/Roteiro/BarraPesquisaServicos/BarraPesquisaServicos";
import FiltroServico from "@/components/Roteiro/FiltroServico/FiltroServico";
import { CardServico } from "@/components/Roteiro/CardServico/CardServico";
import ModalCardServico from "@/components/Roteiro/CardServico/ModalCardServico/ModalCardServico";
import { useRoteiro } from "./context/RoteiroContext";

import { useServicosCard } from "@/hooks/useServicosCard";
import { useServicoModal } from "@/hooks/useServicoModal";
import { subEtapas } from "./context/subEtapas";

import { useEffect, useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import ModalEtapa3 from "@/components/Roteiro/Etapa3/Etapa3";
import { useEtapa3Modal } from "@/hooks/useEtapa3";
import { salvarRoteiro } from "@/api/requisicaoRoteiro";

export default function PaginaRoteiroPersonalizado() {
  const { state, setAtributo, setEtapaAtual } = useRoteiro();
  const { servicos, loading: loadingServicos } = useServicosCard(state);
  const [servicoSelecionado, setServicoSelecionado] = useState<number | null>(null);
  const { servico: servicoModal, loading: loadingModal } = useServicoModal(servicoSelecionado);
  const { open: modalEtapa3Open, close: handleFecharEtapa3 } = useEtapa3Modal();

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
          {loadingServicos ? (
            <Spinner className="w-8 h-8 text-primary" />
          ) : (
            servicos.map((s) => (
              <CardServico
                key={s.id}
                etapa2={state.roteiro.etapa2}
                subEtapaAtual={state.progresso.subEtapaAtual}
                subEtapas={subEtapas}
                servico={s}
                onClick={() => setServicoSelecionado(s.id)}
              />
            ))
          )}
        </div>

        {servicoSelecionado && (
          loadingModal ? (
            <div className="flex justify-center items-center w-[695px] h-[400px]">
              <Spinner className="w-8 h-8 text-primary" />
            </div>
          ) : (
            <ModalCardServico
              etapa2={state.roteiro.etapa2}
              setAtributo={setAtributo}
              servico={servicoModal}
              open={!!servicoSelecionado}
              onOpenChange={() => setServicoSelecionado(null)}
            />
          )
        )}
      </div>

      {/* ETAPA 3 */}
      <ModalEtapa3
        roteiro={state.roteiro}
        etapa3={state.roteiro.etapa3}
        setAtributo={setAtributo}
        open={modalEtapa3Open}
        onOpenChange={(val) => {
          if (!val) handleFecharEtapa3();
        }}
        onClose={handleFecharEtapa3}
      />
    </>
  );
}
