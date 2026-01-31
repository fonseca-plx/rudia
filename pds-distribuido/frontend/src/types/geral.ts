import { Rudiero } from './usuario';

// Mensagens de resposta normalizadas da API (GERAL)
export interface MensagensGerais {
    sucesso: boolean;
    mensagens: { [key: string]: string[] };
}

// Temporario
export interface AvaliacaoServico {
    id: number;
    nota: string;
    comentario: string;
    data_avaliacao: string;
    tipo_objeto: string | string;
    objeto_avaliado: {
        id: number;
        nome: string;
        tipo: string | string;
    };
    rudiero: {
        id: number;
        username: string;
        email: string;
        nome: string;
        telefone: string | null;
        foto_perfil: string | null;
        url_instagram: string | null;
        url_facebook: string | null;
        url_x: string | null;
        url_tiktok: string | null;
        tipo_usuario: string | string;
        tipo_usuario_display: string;
        date_joined: string;
        last_login: string | null;
    };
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
    PUBLICO = 'PUBLICO',
    PRIVADO = 'PRIVADO',
}
