import { LoginDTO, RegistroDTO } from '@/lib/utils/schemas/autenticacao.schema';
import { DadosResposta, RespostaAutenticacao, RespostaRegistro } from '@/types/autenticacao';
import { Usuario } from '@/types/usuario';

export interface TipoContextoAutenticacao {
    usuario: Usuario | null;
    carregando: boolean;
    autenticado: boolean;

    login: (data: LoginDTO) => Promise<DadosResposta>;
    registro: (data: RegistroDTO) => Promise<DadosResposta>;
    logout: () => Promise<void>;
    refresh: () => Promise<void>;
}
