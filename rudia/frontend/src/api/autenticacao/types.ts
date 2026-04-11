export interface TokensAutenticacao {
    access: string;
    refresh: string;
    usuarioId: number | string;
}

// Types e Displays
export type UsuarioType =
    | 'RUDIERO'
    | 'PARCEIRO'
    | 'ADMINISTRADOR'
    | 'MODERADOR';
export type UsuarioDisplay =
    | 'Rudiero'
    | 'Parceiro'
    | 'Administrador'
    | 'Moderador';

export type GeneroType = 'M' | 'F' | 'O' | 'N';
export type GeneroDisplay =
    | 'Masculino'
    | 'Feminino'
    | 'Outro'
    | 'Prefiro Não Informa';

export type StatusType = 'EA' | 'AP' | 'RP';
export type StatusDisplay = 'Em Análise' | 'Aprovada' | 'Reprovada';

export type UsuarioChaveType =
    | 'rudiero'
    | 'parceiro'
    | 'moderador'
    | 'administrador';

// Interfaces de Objeto
export interface UsuarioDetalhe {
    id: number;
    nome: string;
    username: string;
    tipo_usuario: UsuarioType;
    tipo_usuario_display: UsuarioDisplay;
}

export interface Usuario {
    id: number;
    nome: string;
    username: string;
    email: string;
    telefone?: string;
    foto_perfil?: string;
    url_instagram?: string;
    url_facebook?: string;
    url_x?: string;
    url_tiktok?: string;
    date_joined: string;
    last_login: string;
}

export interface Rudiero extends Usuario {
    data_nascimento: string;
    genero: GeneroType;
    genero_display: GeneroDisplay;
}

export interface Parceiro extends Usuario {
    cnpj: string;
    ativo: boolean;
    data_admissao?: string;
    proposta_status: PropostaStatus;
}

export interface PropostaStatus {
    status: StatusType;
    data_criacao: string;
    comentario_moderador?: string;
}

// Autenticação
export interface RespostaAutenticacao<T = never> {
    access?: string;
    refresh?: string;
    user?: T;
    mensagem?: string;
}

// Registros
export type RespostaRegistro<T> = { mensagem: string } & Record<
    UsuarioChaveType,
    T
>;
