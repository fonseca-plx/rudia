import { obterServicos } from "@/api/servico/servico.fetch";
import { ListaServicosResponseDTO } from "@/schemas/servico.schema";
import { useEffect, useState } from "react";

interface FiltrosUseServicos {
  page?: number;
  size?: number;
}

export function useServicos(filtros: FiltrosUseServicos = {}) {
  const [servicos, setServicos] = useState<
    ListaServicosResponseDTO | undefined
  >(undefined);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const { page = 1, size = 10 } = filtros;

  useEffect(() => {
    async function carregarServicos() {
      try {
        setCarregando(true);
        setErro(null);
        setServicos(undefined);

        const resposta = await obterServicos({ page, size });

        setServicos(resposta);
      } catch {
        setErro("Erro ao obter serviços");
      } finally {
        setCarregando(false);
      }
    }

    carregarServicos();
  }, [page, size]);

  return { servicos, carregando, erro };
}
