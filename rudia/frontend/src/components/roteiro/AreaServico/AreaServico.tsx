'use client'

import { useFetchServicosCard } from "@/hooks/useServicosCard"
import { CardServico } from "../CardServico/CardServico";
import { useRoteiroContext } from "@/app/roteiro/context/RoteiroContext";
import { Spinner } from "@/components/ui/spinner";
import { useState } from "react";
import ModalCardServico from "../CardServico/ModalCardServico/ModalCardServico";

export default function AreaServico() {
  const [servicoSelecionado, setServicoSelecionado] = useState<number | null>(null);

  const { state, setAtributo } = useRoteiroContext();
  const { servicos, loading } = useFetchServicosCard(state, setAtributo);

  const { etapa2 } = state.roteiro;
  const { subEtapaAtual } = state.progresso;

  return (
    <>
      <div className="flex flex-wrap justify-start items-center w-[220px] md:w-[460px] lg:w-[700px] gap-5">
        { loading ? (
          <div className="flex justify-center items-center w-full h-full">
            <Spinner className="w-10 h-10 text-amber-500" />
          </div>
        ) : (
          servicos.map((servico) => (
            <CardServico
              key={ servico.id }
              etapa2={ etapa2 }
              subEtapaAtual={ subEtapaAtual }
              servico={ servico }
              onClick={() => setServicoSelecionado(servico.id)}
            />
          ))) 
        }
      </div>

      { servicoSelecionado && (
          <ModalCardServico
            etapa2={etapa2}
            setAtributo={setAtributo}
            subEtapaAtual={state.progresso.subEtapaAtual}
            idServico={servicoSelecionado}
            open={!!servicoSelecionado}
            onOpenChange={() => setServicoSelecionado(null)}
          />
      ) }
    </>
  )
}