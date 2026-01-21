import { Parceiro } from './usuario';
import { CategoriaGET, TagGET } from './categoria';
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
    tags: TagGET[];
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

export const etapasServico: Record<number, { categoria: string; titulo: string; placeholder: string }> = {
    2: {
        categoria: 'Hospedagem',
        titulo: 'Selecione onde deseja ficar',
        placeholder: 'Pesquise por pousada, hotel...',
    },
    3: {
        categoria: 'Lazer',
        titulo: 'Selecione como deseja se divertir',
        placeholder: 'Pesquise por passeios, parques...',
    },
    4: {
        categoria: 'Alimentação',
        titulo: 'Selecione o que deseja comer',
        placeholder: 'Pesquise por restaurantes, bares...',
    },
    5: {
        categoria: 'Transporte',
        titulo: 'Selecione como deseja se locomover',
        placeholder: 'Pesquise por ônibus, carro...',
    },
} as const;

// Fetchs Servicos

export interface RespostaServicos {
    count: number;
    results: ServicoGET[];
}