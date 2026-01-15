import { Parceiro } from './usuario';
import { CategoriaGET } from './categoria';
import { CidadeGET } from './cidadeEstado';

export interface ServicoGET {
    id: number;
    nome: string;
    descricao: string;
    avaliacao_geral: number; // Vem do Backend
    preco_medio: number; // Vem do Backend
    imagem_capa: string;
    capacidade_maxima?: number;
    preco_minimo: number;
    preco_maximo: number;
    ativo: boolean; // Vem do Backend
    data_admissao: Date; // Vem do Backend
    data_atualizacao: Date; // Vem do Backend
    parceiro: Parceiro;
    horarios_funcionamento: HorarioFuncionamentoGET[];
    categoria: CategoriaGET;
    cidade: CidadeGET;
    endereco: EnderecoGET;
    total_avaliacoes: number; // Vem do Backend
}

export interface ServicoPOST {
    nome: string;
    descricao: string;
    imagem_capa: string;
    capacidade_maxima?: number;
    preco_minimo: number;
    preco_maximo: number;
    idParceiro: number;
    horarios_funcionamento: HorarioFuncionamentoPOST[]; //AJUSTE
    idCategoria: number;
    idCidade: number;
    endereco: EnderecoPOST;
}

// Horario de Funcionamento (SERVIÇOS)
export type DiaSemana = 'DOM' | 'SEG' | 'TER' | 'QUA' | 'QUI' | 'SEX' | 'SAB';

export interface HorarioFuncionamentoGET extends HorarioFuncionamentoPOST {
    id: number;
}
export interface HorarioFuncionamentoPOST {
    hora_abertura: string;
    hora_fechamento: string;
    dia_semana: DiaSemana;
}

// Endereço (SERVIÇOS)
export interface EnderecoGET extends EnderecoPOST {
    id: number;
}
export interface EnderecoPOST {
    cep: string;
    logradouro: string;
    numero: string;
    complemento?: string;
}

export const etapasServico: Record<number, { categoriaId: number; titulo: string; placeholder: string }> = {
    2: {
        categoriaId: 1, // Hospedagem
        titulo: 'Escolha a sua hospedagem',
        placeholder: 'Pesquise por hospedagens',
    },
    3: {
        categoriaId: 3, // Lazer
        titulo: 'Escolha sua diversão',
        placeholder: 'Pesquise por atividades de lazer',
    },
    4: {
        categoriaId: 2, // Alimentação
        titulo: 'Escolha onde comer',
        placeholder: 'Pesquise por restaurantes',
    },
    5: {
        categoriaId: 4, // Transporte
        titulo: 'Escolha seu transporte',
        placeholder: 'Pesquise por transportes',
    },
} as const;
