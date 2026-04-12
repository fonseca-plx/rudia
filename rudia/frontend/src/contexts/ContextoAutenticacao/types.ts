import {
    LoginRequestDTO,
    UsuarioDetalheDTO,
} from '@/schemas/autenticacao.schema';

export interface IAutenticacaoContextType {
    // Valores
    usuario: UsuarioDetalheDTO | null;
    estaAutenticado: boolean;
    carregando: boolean;

    // Funções
    autenticar: (dados: LoginRequestDTO) => void;
    desconectar: () => void;
}
