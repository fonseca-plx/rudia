import { LoginDTO } from '@/schemas/autenticacao.schema';

export interface IAuthContextType {

    // Funções
    login: (dados: LoginDTO) => void;
    logout: () => void;
}
