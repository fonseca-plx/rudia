
import { Etapa2, Servico } from "@/lib/utils/interfacesRequisicao";

export const servicoEstaSelecionado = (
  servico: Servico,
  etapa2: Etapa2
): boolean => {
  const categoria = servico.categoria.nome;

  switch (categoria) {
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
