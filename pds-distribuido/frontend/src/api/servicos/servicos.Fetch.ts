import { API_BASE_URL, ENDPOINTS_SERVICOS } from "../apiConfig"

export const obterCategoriaServicos = async (categoria: number): Promise<> => {
    const resposta = await fetch(API_BASE_URL + ENDPOINTS_SERVICOS.SERVICOS + "/" + categoria, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        }
    })
}