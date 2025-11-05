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

import { use, useEffect, useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import ModalEtapa3 from "@/components/Roteiro/Etapa3/Etapa3";

export default function PaginaRoteiroPersonalizado() {
  const { state, setAtributo, setEtapaAtual } = useRoteiro();
  const { servicos, loading: loadingServicos } = useServicosCard(state);
  const [servicoSelecionado, setServicoSelecionado] = useState<number | null>(null);
  const { servico: servicoModal, loading: loadingModal, error } = useServicoModal(servicoSelecionado);
  const [openModalEtapa3, onOpenChange] = useState<boolean>(false);

  useEffect(() => {
    onOpenChange(state.progresso.etapaAtual === 3);
  }, [state.progresso.etapaAtual]);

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
            <Spinner className="w-10 h-10 text-amber-500" />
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
          <ModalCardServico
            etapa2={state.roteiro.etapa2}
            setAtributo={setAtributo}
            subEtapaAtual={state.progresso.subEtapaAtual}
            servico={servicoModal}
            loading={loadingModal}
            error={error} // Adicione esta prop ao ModalCardServico
            open={!!servicoSelecionado}
            onOpenChange={() => setServicoSelecionado(null)}
          />
        )}
      </div>

      {/* ETAPA 3 */}
      <ModalEtapa3
        roteiro={state.roteiro}
        etapa3={state.roteiro.etapa3}
        setAtributo={setAtributo}
        open={openModalEtapa3}
        openChange={onOpenChange}
      />
    </>
  );
}
