import { Usuario, UsuarioDetalhe } from './usuario';

// RESPOSTAS DA API PARA LOGIN - SUCCESS E FAIL
export type RespostaSucessoAutenticacao =
    | { access: string; refresh: string; user: UsuarioDetalhe } // Mensagem do LOGIN
    | { mensagem: string } // Mensagem do LOGOUT
    | UsuarioDetalhe; // Mensagem do ME

export type RespostaFalhaAutenticacao =
    | { detail: string; code?: string } // DRF/Simple JWT para erros de permissão ou token inválido + Código de erro ("token_not_valid")
    | { [campo: string]: string[] } // Erros de Validação - Par: {Campo:Valor}
    | { error: string }; // Erros Gerais e Personalizados

export type RespostaAutenticacao =
    | RespostaSucessoAutenticacao
    | RespostaFalhaAutenticacao;

// RESPOSTAS DA API PARA REGISTROS - SUCCESS E FAIL
export type TipoUsuarioKey =
    | 'rudiero'
    | 'parceiro'
    | 'moderador'
    | 'administrador';

export type RespostaSucessoRegistro<K extends TipoUsuarioKey> = {
    mensagem: string;
} & Record<K, Usuario>;

export type RespostaFalhaRegistro =
    | { detail: string } // Erros 401, 403, 404
    | { [campo: string]: string[] }; // Erro 400 (Validação)

export type RespostaRegistro =
    | RespostaSucessoRegistro<TipoUsuarioKey>
    | RespostaFalhaRegistro;

// INTERFACES DE RESPOSTA PARA O FRONTEND
export interface DadosRespostaSucesso {
    sucesso: true;
    mensagem?: string;
    usuario?: Usuario;
}

export interface DadosRespostaFalha {
    sucesso: false;
    mensagens: Record<string, string[]>;
}

export type DadosResposta = DadosRespostaSucesso | DadosRespostaFalha;

// TOKENS DE AUTENTICAÇÃO
export interface TokensAutenticacao {
    access: string;
    refresh: string;
    identificador_usuario: number;
}

export type TipoTokenAutenticacao = 'ACCESS' | 'REFRESH';
