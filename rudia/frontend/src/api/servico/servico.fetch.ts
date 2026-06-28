import { ENDPOINTS } from "@/api/ApiConfig";
import { fetchPadrao } from "@/api/UtilsApi";
import { Paginator } from "@/contexts/ContextoViagemPersonalizada/types";
import { CategoriaTypeDTO } from "@/schemas/categoria-tag.schema";
import {
  ListaServicosResponseSchema,
  ServicoCompletoSchema,
  ServicosCategoriaResponseSchema,
} from "@/schemas/servico.schema";

export const obterServicoPorId = async (id: number) => {
  return await fetchPadrao({
    resource: `${ENDPOINTS.SERVICO_POR_ID}${id}`,
    authorization: false,
    options: {
      method: "GET",
    },
    zodSchema: ServicoCompletoSchema,
  });
};

export interface FiltrosListagemServicos {
  page?: number;
  size?: number;
}

export const obterServicos = async (filtros: FiltrosListagemServicos = {}) => {
  const { page = 1, size = 10 } = filtros;

  return await fetchPadrao({
    resource: `${ENDPOINTS.SERVICO_POR_ID}?page=${page}&size=${size}`,
    authorization: false,
    options: {
      method: "GET",
    },
    zodSchema: ListaServicosResponseSchema,
  });
};

export interface FiltrosServico {
  categoria: CategoriaTypeDTO | number;
  destino: number;
  viajantes: number;
  search: string | null;
  ordenacao: string | null;
  paginacao: Paginator;
}

export const obterServicosPorCategoria = async (filtros: FiltrosServico) => {
  const { categoria, destino, viajantes, search, ordenacao, paginacao } =
    filtros;

  return await fetchPadrao({
    resource: `${ENDPOINTS.SERVICOS_POR_CATEGORIA}${categoria}?destino=${destino}&search=${search}&order=${ordenacao}&size=${paginacao.size}&page=${paginacao.page}`,
    authorization: false,
    options: {
      method: "GET",
    },
    zodSchema: ServicosCategoriaResponseSchema,
  });
};
