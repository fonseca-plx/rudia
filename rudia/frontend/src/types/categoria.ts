// Categoria/TAG (SERVIÇOS)
export type CategoriaNome = "Hospedagem" | "Lazer" | "Alimentação" | "Transporte";

// Temporario
export interface CategoriaServico {
    id: number;
    nome: string;
    total_servicos: number;
}

export interface CategoriaGET extends CategoriaPOST {
    id: number;
}
export interface CategoriaPOST {
    nome: CategoriaNome;
}

export interface TagGET {
    id: number;
    nome: string;
    descricao: string;
    categoria: CategoriaGET;
}

export interface TagPOST {
    nome: string;
    descricao: string;
    idCategoria: number;
}