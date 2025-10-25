export interface Tag {
    id: number;
    nome: string;
    descricao: string;
}

export interface Avaliacao {
    id: number;
    usuario: string;
    descricao: string;
    nota: number;
}

export interface Categoria {
    id: number;
    nome: "Hospedagem" | "Lazer" | "Alimentação" | "Transporte";
}

export interface Servico {
    id: number;
    nome: string;
    descricao: string;
    imagem: string;
    preco_medio: string;
    avaliacao: number;
    endereco: string;
    categoria: Categoria;
    tags: Tag[];
    avaliacoes: Avaliacao[];
}

export interface Cidade {
    id: number;
    nome: string;
    estado: "AC" | "AL" | "AP" | "AM" | "BA" | "CE" | "DF" | "ES" | "GO" | "MA" | "MT" | "MS" | "MG" | "PA" | "PB" | "PR" | "PE" | "PI" | "RJ" | "RN" | "RS" | "RO" | "RR" | "SC" | "SP" | "SE" | "TO";
}