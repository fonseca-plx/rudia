import { ViagemPOST } from "@/types/viagem";
import { API_BASE_URL, ENDPOINTS_VIAGENS } from "../apiConfig";

export async function salvarViagemPersonalizada(viagem: ViagemPOST) {
    const token = localStorage.getItem("access");
    
    if (!token) {
        throw new Error("Usuário não autenticado");
    }

    const response = await fetch(`${API_BASE_URL}${ENDPOINTS_VIAGENS.VIAGENS}`, {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify(viagem),
        });

    return await response.json();
} 