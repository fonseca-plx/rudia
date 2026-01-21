import { Rudiero } from "./usuario";

// Mensagens de resposta normalizadas da API (GERAL)
export interface MensagensGerais {
    sucesso: boolean;
    mensagens: { [key: string]: string[] };
}

// Persistências vindas ou enviadas para API (GERAL)
export interface AvaliacaoGET {
    id: number;
    nota: number;
    comentario: string;
    rudiero: Rudiero;
}

export interface ImagemGET {
    id: number;
    imagem: string;
}
export interface ImagemPOST {
    imagem: string;
}

// Tipos (GERAL)
export enum Visibilidade {
    PUBLICO = "PUBLICO",
    PRIVADO = "PRIVADO",
} 