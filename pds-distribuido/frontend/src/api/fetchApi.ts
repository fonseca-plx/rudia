
import { API_BASE_URL } from "./apiConfig";

export async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const resposta = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!resposta.ok) {
        const erro = await resposta.text();
        throw new Error(`Erro ${resposta.status}: ${resposta.statusText} - ${erro}`);
    }

    return resposta.json() as Promise<T>;
}
