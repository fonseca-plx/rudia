import { Paginacao } from '@/api/types';
import { Usuario } from '@/api/autenticacao/types';
import { Cidade, CidadeParcial, SiglaUF } from '@/api/cidade/types';

// Types e Displays
export type CategoriaType =
    | 'Hospedagem'
    | 'Lazer'
    | 'Alimentação'
    | 'Transporte';

export type DiaSemanaType =
    | 'DOM'
    | 'SEG'
    | 'TER'
    | 'QUA'
    | 'QUI'
    | 'SEX'
    | 'SAB';
export type DiaSemanaDisplay =
    | 'Domingo'
    | 'Segunda-feira'
    | 'Terça-feira'
    | 'Quarta-feira'
    | 'Quinta-feira'
    | 'Sexta-feira'
    | 'Sábado';

export interface Endereco {
    id: number;
    cep: string;
    logradouro: string;
    numero: string;
    complemento?: string;
    endereco_completo: string;
}

export interface HorarioFuncionamento {
    id: number;
    dia_semana: DiaSemanaType;
    dia_semana_display: DiaSemanaDisplay;
    hora_abertura: string;
    hora_fechamento: string;
}

export interface Categoria {
    id: number;
    nome: CategoriaType;
    total_servicos: number;
}

export interface Tag {
    id: number;
    nome: string;
}

// Avaliações
export interface ResumoAvaliacoes {
    media_geral: number;
    total: number;
    // Se necessário fragmentar no futuro
    distribuicao: {
        cinco_estrelas: number;
        quatro_estrelas: number;
        tres_estrelas: number;
        dois_estrelas: number;
        uma_estrela: number;
    };
}

export interface Avaliacao {
    id: number;
    nota: number;
    comentario: string;
    rudiero_username: string;
    rudiero_nome: string;
    rudiero_foto: string | null;
    data_avaliacao: string;
}

// Serviço por ID (Service By ID)
export interface ServicoCompleto {
    id: number;
    nome: string;
    descricao: string;
    capacidade_maxima: string;
    preco_minimo: number;
    preco_maximo: number;
    preco_medio: number;
    imagem_capa_url: string;
    ativo: boolean;
    data_admissao: string | null;
    categoria: Pick<Categoria, 'id' | 'nome'>;
    cidade: CidadeParcial;
    parceiro: Pick<Usuario, 'id' | 'username' | 'foto_perfil'>;
    endereco: Endereco;
    tags: Tag[];
    horarios_funcionamento: HorarioFuncionamento[];
    avaliacoes_resumo: ResumoAvaliacoes;
    ultimas_avaliacoes: Avaliacao[];
    links: {
        avaliacoes: string;
        categoria: string;
    };
}

// Serviços por Categoria (Services By Category)
export type ServicoParcial = Pick<
    ServicoCompleto,
    'id' | 'nome' | 'descricao' | 'imagem_capa_url' | 'preco_medio'
> & {
    avaliacao_geral: number;
    categoria_nome: string;
    cidade_nome: string;
    cidade_estado: SiglaUF;
};

export interface PropostaServico {
    
}

export interface FiltrosServico {
    categoria: number;
    destino: number;
    viajantes: number;
}

// Interfaces de Resposta de Requisição
export interface ServicosCategoriaResponse {
    categoria: Omit<Categoria, 'total_servicos'>;
    filtros_aplicados: {
        destino: number | null;
        viajantes: number | null;
    };
    paginacao: Paginacao;
    servico: ServicoParcial[];
}

export interface CategoriasServicoResponse {
    count: number;
    results: Categoria[];
}
