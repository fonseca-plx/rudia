import { CategoriaServico } from "@/types/categoria";
import { API_BASE_URL, ENDPOINTS_SERVICOS } from "../apiConfig";

export const obterCategoriasServicos = async (): Promise<CategoriaServico[]> => {
    const resposta = await fetch(`${API_BASE_URL}${ENDPOINTS_SERVICOS.CATEGORIAS_SERVICOS}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        }
    })

    if (!resposta.ok) {
        throw new Error('Erro ao obter categorias de serviços');
    }

    const dados = await resposta.json();
    return dados.results as CategoriaServico[];
}