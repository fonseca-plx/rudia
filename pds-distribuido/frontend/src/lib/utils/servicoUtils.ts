
import { SubEtapaType } from "@/app/roteiro/context/types";
import { CategoriaNome, Etapa2, ServicoCard } from "@/lib/utils/interfacesRequisicao";

export const servicoEstaSelecionado = (
  etapa2: Etapa2,
  subEtapaAtual: CategoriaNome | null,
  servico: ServicoCard
): boolean => {
  if (!subEtapaAtual) return false;
  
  switch (subEtapaAtual) {
    case "Hospedagem":
      return etapa2.hospedagem === servico.id;
    case "Transporte":
      return etapa2.transporte === servico.id;
    case "Lazer":
      return etapa2.lazer.includes(servico.id);
    case "Alimentação":
      return etapa2.alimentacao.includes(servico.id);
    default:
      return false;
  }
};
