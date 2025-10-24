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
    icon?: React.ReactNode;
    cor?: string;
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