// src/hooks/useCidades.ts
import { useEffect, useState } from "react";
import { fetchCidades } from "@/api/requisicaoCidade";
import { Cidade } from "@/lib/utils/interfacesRequisicao";

export function useCidades() {
  const [cidades, setCidades] = useState<Cidade[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (cidades.length > 0) return;

    let cancelado = false;
    setLoading(true);

    fetchCidades()
      .then((dados) => {
        if (!cancelado) setCidades(dados);
      })
      .finally(() => {
        if (!cancelado) setLoading(false);
      });

    return () => {
      cancelado = true;
    };
  }, [cidades]);

  return { cidades, loading };
}
