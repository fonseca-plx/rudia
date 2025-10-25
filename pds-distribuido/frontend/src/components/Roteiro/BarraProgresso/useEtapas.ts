
import { Etapa } from "@/app/roteiro/page";

interface UseEtapasResult {
  indiceAtual: number;
  avancar: () => Etapa | null;
  voltar: () => Etapa | null;
}

export function useEtapas(etapas: Etapa[], etapaAtual: Etapa | null): UseEtapasResult {
  if (!etapaAtual) return { indiceAtual: -1, avancar: () => null, voltar: () => null };

  const indiceAtual = etapas.findIndex(categoria => categoria.id === etapaAtual.id);

  const avancar = () =>
    indiceAtual < etapas.length - 1
      ? etapas[indiceAtual + 1]
      : etapaAtual;

  const voltar = () =>
    indiceAtual > 0
      ? etapas[indiceAtual - 1]
      : etapaAtual;

  return { indiceAtual, avancar, voltar };
}
