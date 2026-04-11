import { Usuario } from '@/api/autenticacao/types';
import { CidadeParcial } from '@/api/cidade/types';
import { CategoriaType } from '@/api/servico/types';

// Types e Displays
export type VisibilidadeType = 'PUBLICO' | 'PRIVADO';
export type VisibilidadeDisplay = 'Público' | 'Privado';

export interface ServicoViagem {
    id: number;
    nome: string;
    categoria: CategoriaType;
    preco_medio: number;
    imagem_capa_url: string;
    parceiro: Pick<Usuario, 'id' | 'username'>;
}

export interface ServicosViagem {
    hospedagem: ServicoViagem;
    transporte: ServicoViagem;
    alimentacao: ServicoViagem[];
    lazer: ServicoViagem[];
}

export interface Viagem {
    id: number;
    nome: string;
    descricao: string;
    dias: number;
    orcamento_total: string;
    viajantes_adultos: number;
    viajantes_criancas: number;
    total_viajantes: number;
    visibilidade: VisibilidadeType;
    data_criacao: string;
    rudiero: Pick<Usuario, 'id' | 'username' | 'nome' | 'email'>;
    cidade_destino: CidadeParcial;
    servicos: ServicosViagem;
}

export interface ViagemResponse {
    mensagem: string;
    viagem: Viagem;
}


