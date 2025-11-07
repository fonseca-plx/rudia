// Serviço
export interface ServicoCard {
    id: number;
    nome: string;
    descricao: string;
    avaliacao_geral: number;
    preco_medio: number;
    imagem_capa: string;
}

export interface ServicoModal extends ServicoCard {
    categoria: Categoria;
    cidade: Cidade;
    endereco: Endereco;
    tags: Tag[];
    avaliacoes: Avaliacao[];
    total_avaliacoes: number;
}

export interface ServicoCompleto extends ServicoModal {
    capacidade_maxima: number;
    preco_minimo: number;
    preco_maximo: number;
    ativo: boolean;
    data_admissao: Date;
    data_atualizacao: Date;
    parceiro: Parceiro;
    imagens: Imagem[];
    horarios_funcionamento: HorarioFuncionamento[];
}

// Categoria/TAG (SERVIÇOS)
export type CategoriaNome = "Hospedagem" | "Lazer" | "Alimentação" | "Transporte";

export interface Categoria {
    id: number;
    nome: CategoriaNome;
}

export interface Tag {
    id: number;
    nome: string;
    descricao: string;
    categoria: Categoria;
}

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

// Endereço (SERVIÇOS)
export interface Endereco {
    id: number;
    cep: string;
    logradouro: string;
    numero: string;
    complemento?: string;
}

// Avaliações (GERAL)
export interface Avaliacao {
    id: number;
    nota: number;
    comentario: string;
    rudiero: Rudiero;
}

// Imagens (GERAL)
export interface Imagem {
    id: number;
    imagem: string;
}

// Horário de Funcionamento (SERVIÇOS)
export type DiaSemana =
    "DOM" | "SEG" | "TER" | "QUA" | "QUI" | "SEX" | "SAB"

export interface HorarioFuncionamento {
    id: number;
    hora_abertura: string;
    hora_fechamento: string;
    dia_semana: DiaSemana;
}

// Usuários (TODOS)
interface Usuario {
    id: number;
    nome: string;
    username: string;
    email: string;
    telefone: string;
    foto_perfil: string;
    urls_redes: URLsRedes[];
}

interface URLsRedes {
    url: string;
}

export interface Rudiero extends Usuario {
    data_nascimento: Date;
    genero: string;
}

export interface Parceiro extends Usuario {
    cnpj: string;
    ativo: boolean;
    data_admissao?: Date;
}

// Roteiro
export enum Visibilidade {
    PUBLICO = "PUBLICO",
    PRIVADO = "PRIVADO",
} 

interface RoteiroGET {
    id: number;
    nome: string;
    descricao: string;
    data_partida: string;
    data_retorno: string;
    orcamento_total: number;
    viajantes: number;
    visibilidade: Visibilidade;
    data_criacao: Date;
    rudiero: Rudiero;
    cidade_destino: Cidade;
    servicos: ServicoCard[];
}

// Etapas da Criação do Roteiro
export interface RoteiroPOST {
    etapa1: Etapa1;
    etapa2: Etapa2;
    etapa3: Etapa3;
}

export interface Etapa1 {
    cidade_destino: number | null;
    data_partida: Date | null;
    data_retorno: Date | null;
    viajantes: number | null;
}

export interface Etapa2 {
    hospedagem: number | null;
    transporte: number | null;
    lazer: number[];
    alimentacao: number[];
}

export interface Etapa3 {
    nome: string;
    descricao: string;
    visibilidade: Visibilidade;
}
