// Cidade/Estado
export interface Cidade {
    id: number;
    nome: string;
    estado: Estado;
}

export type SiglaUF =
  | "AC" | "AL" | "AP" | "AM" | "BA" | "CE" | "DF" | "ES" | "GO" | "MA"
  | "MT" | "MS" | "MG" | "PA" | "PB" | "PR" | "PE" | "PI" | "RJ" | "RN"
  | "RS" | "RO" | "RR" | "SC" | "SP" | "SE" | "TO";

export interface Estado {
    id: number;
    nome: string;
    sigla: SiglaUF;
}