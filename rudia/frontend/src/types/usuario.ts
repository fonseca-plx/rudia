// DISPLAYS
const Generos = {
    M: 'Masculino',
    F: 'Feminino',
    O: 'Outro',
    N: 'Prefiro Não Informar',
} as const;

export type GeneroRecord = typeof Generos[keyof typeof Generos];

export const StatusProposta = {
    EA: 'Em Análise',
    AP: 'Aprovada',
    RP: 'Reprovada',
} as const;

export type StatusPropostaRecord = typeof StatusProposta[keyof typeof StatusProposta];

const TipoUsuario = {
    RUDIERO: 'Rudiero',
    PARCEIRO: 'Parceiro',
    MODERADOR: 'Moderador',
    ADMINISTRADOR: 'Administrador',
} as const;

export type TipoUsuarioRecord = typeof TipoUsuario[keyof typeof TipoUsuario];

// PADRÕES GERAIS PARA USUÁRIO
interface UsuarioPadrao {
    id: number;
    username: string;
    nome: string;
    email: string;
    telefone?: string;
    foto_perfil?: string;
    url_instagram?: string;
    url_facebook?: string;
    url_x?: string;
    url_tiktok?: string;
}

interface PropostaStatus {
    status: StatusPropostaRecord;
    data_criacao: Date;
    comentario_moderador?: string;
}

// USUÁRIOS
export interface Rudiero extends UsuarioPadrao {
    data_nascimento?: string;
    genero?: GeneroRecord;
}

export interface Parceiro extends UsuarioPadrao {
    cnpj: string;
    ativo: boolean;
    data_admissao?: Date;
    proposta_status: PropostaStatus;
}

export interface UsuarioDetalhe extends UsuarioPadrao {
    tipo_usuario: TipoUsuarioRecord;
}

export type Usuario = Rudiero | Parceiro | UsuarioDetalhe;
