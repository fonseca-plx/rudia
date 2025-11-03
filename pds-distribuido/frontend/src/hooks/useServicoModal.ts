import { useEffect, useState } from "react";
import { servicoModalGet } from "@/api/requisicoesServico";
import { ServicoModal } from "@/lib/utils/interfacesRequisicao";

export function useServicoModal(servicoSelecionado: number | null) {
  const [servico, setServico] = useState<ServicoModal | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!servicoSelecionado) {
      setServico(null);
      setError(null);
      return;
    }

    let cancelado = false;
    setLoading(true);
    setError(null);

    servicoModalGet(servicoSelecionado)
      .then((res) => {
        if (!cancelado) setServico(res || null);
      })
      .catch((err) => {
        if (!cancelado) {
          console.error("Erro ao carregar detalhes do serviço:", err);
          setError("Não foi possível carregar os detalhes do serviço. Tente novamente mais tarde.");
          setServico(null);
        }
      })
      .finally(() => {
        if (!cancelado) setLoading(false);
      });

    return () => {
      cancelado = true;
    };
  }, [servicoSelecionado]);

  return { servico, loading, error };
}