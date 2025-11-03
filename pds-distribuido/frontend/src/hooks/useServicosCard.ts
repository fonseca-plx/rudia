
import { useEffect, useState } from "react";
import { servicosCardGet } from "@/api/requisicoesServico";
import { ProgressoRoteiro } from "@/app/roteiro/context/types";
import { ServicoCard } from "@/lib/utils/interfacesRequisicao";

export function useServicosCard(state: ProgressoRoteiro) {
  const [servicos, setServicos] = useState<ServicoCard[]>([]);
  const [loading, setLoading] = useState(false);

  const { etapaAtual, subEtapaAtual } = state.progresso;

  useEffect(() => {
    if (etapaAtual !== 2 || !subEtapaAtual) return;

    let cancelado = false;
    setLoading(true);

    servicosCardGet(state)
      .then((res) => {
        if (!cancelado) setServicos(res || []);
      })
      .finally(() => {
        if (!cancelado) setLoading(false);
      });

    return () => {
      cancelado = true;
    };
  }, [etapaAtual, subEtapaAtual, state]);

  return { servicos, loading, setServicos };
}
