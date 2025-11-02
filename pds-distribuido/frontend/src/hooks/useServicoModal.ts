
import { useEffect, useState } from "react";
import { servicoModalGet } from "@/api/requisicoesServico";
import { ServicoModal } from "@/lib/utils/interfacesRequisicao";

export function useServicoModal(servicoSelecionado: number | null) {
  const [servico, setServico] = useState<ServicoModal | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!servicoSelecionado) {
      setServico(null);
      return;
    }

    let cancelado = false;
    setLoading(true);

    servicoModalGet(servicoSelecionado)
      .then((res) => {
        if (!cancelado) setServico(res || null);
      })
      .finally(() => {
        if (!cancelado) setLoading(false);
      });

    return () => {
      cancelado = true;
    };
  }, [servicoSelecionado]);

  return { servico, loading };
}
