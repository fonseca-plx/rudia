
import { Categoria } from "@/components/utils/interfaces";

export function useEtapas(categorias: Categoria[], categoriaAtual: Categoria) {
  const indiceAtual = categorias.findIndex(categoria => categoria.id === categoriaAtual.id);

  const avancar = () =>
    indiceAtual < categorias.length - 1
      ? categorias[indiceAtual + 1]
      : categoriaAtual;

  const voltar = () =>
    indiceAtual > 0
      ? categorias[indiceAtual - 1]
      : categoriaAtual;

  return { indiceAtual, avancar, voltar };
}
