// Cidade/Estado
export interface CidadeGET {
    id: number;
    nome: string;
    estado: EstadoGET;
    total_imagens: number;
}
export interface CidadePOST {
    nome: string;
    idEstado: number;
}

export type SiglaUF =
    | "AC" | "AL" | "AP" | "AM" | "BA" | "CE" | "DF" | "ES" | "GO" | "MA"
    | "MT" | "MS" | "MG" | "PA" | "PB" | "PR" | "PE" | "PI" | "RJ" | "RN"
    | "RS" | "RO" | "RR" | "SC" | "SP" | "SE" | "TO";

export interface EstadoGET extends EstadoPOST {
    id: number;
}

export interface EstadoPOST {
    nome: string;
    sigla: SiglaUF;
}

// Fetchs Cidades/Estado

export interface RespostaCidades {
    count: number;
    results: CidadeGET[];
}