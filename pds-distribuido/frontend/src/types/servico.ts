import { Parceiro } from './usuario';
import { CategoriaGET, TagGET } from './categoria';
import { CidadeGET } from './cidadeEstado';

// Mudanças Temporarias
export interface ServicoCompleto {
    id: number;
    nome: string;
    descricao: string;
    capacidade_maxima: number | null;
    preco_minimo: number;
    preco_maximo: number;
    preco_medio: number;
    imagem_capa_url: string;
    ativo: boolean;
    data_admissao: Date;
    categoria: {
        id: number;
        nome: string;
    };
    cidade: {
        id: number;
        nome: string;
        estado_sigla: string;
    };
    parceiro: {
        id: number;
        username: string;
        foto_perfil_url: string | null;
    };
    endereco: {
        id: number;
        cep: string;
        logradouro: string;
        numero: string;
        complemento: string | null;
        endereco_completo: string;
    }
    tags: {
        id: number;
        nome: string;
    }[];
    horarios_funcionamento: {
        id: number;
        dia_semana: string;
        dia_semana_display: string;
        hora_abertura: string;
        hora_fechamento: string;
    }[];
    avaliacoes_resumo: {
        media_geral: number;
        total: number;
        distribucao: {
            cinco_estrelas: number;
            quatro_estrelas: number;
            tres_estrelas: number;
            dois_estrelas: number;
            uma_estrela: number;
        }[];
    }
    ultimas_avaliacoes: {
        id: number;
        nota: number;
        comentario: string;
        rudiero_username: string;
        rudiero_nome: string;
        rudiero_foto: string | null;
        data_avaliacao: Date;
    }[];
    links: {
        avaliacoes: string;
        categoria: string;
    }
}

export interface ServicosCard {
    id: number;
    nome: string;
    descricao: string;
    imagem_capa_url: string;
    avaliacao_geral: number;
    preco_medio: number;
    categoria_nome: string;
    cidade_nome: string;
    cidade_estado: string;
}


// Serviço (Geral)
export interface ServicoGET {
    id: number;
    nome: string;
    descricao: string;
    avaliacao_geral: number;
    preco_medio: number;
    imagem_capa_url: string;
    capacidade_maxima?: number;
    preco_minimo: number;
    preco_maximo: number;
    ativo: boolean;
    data_admissao: Date;
    data_atualizacao: Date;
    parceiro: Parceiro;
    horarios_funcionamento: HorarioFuncionamentoGET[];
    categoria: CategoriaGET;
    cidade: CidadeGET;
    endereco: EnderecoGET;
    tags: TagGET[];
    total_avaliacoes: number;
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