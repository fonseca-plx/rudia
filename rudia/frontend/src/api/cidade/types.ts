// Types e Displays
export type SiglaUF =
    | "AC" | "AL" | "AP" | "AM" | "BA" | "CE" | "DF" | "ES" | "GO" | "MA"
    | "MT" | "MS" | "MG" | "PA" | "PB" | "PR" | "PE" | "PI" | "RJ" | "RN"
    | "RS" | "RO" | "RR" | "SC" | "SP" | "SE" | "TO";

export interface Cidade {
    id: number;
    nome: string;
    estado: Omit<Estado, 'total_cidades'>;
    total_imagens: number;
}

export interface Estado {
    id: number;
    nome: string;
    sigla: SiglaUF;
    total_cidades: number;
}

export type CidadeParcial = Pick<Cidade, 'id' | 'nome'> & { estado_sigla: SiglaUF };

export interface CidadesEstadosResponse<T> {
    count?: number;
    result: T;
}
