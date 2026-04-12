'use client';

import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react';
import { IAutenticacaoContextType } from './types';
import {
    login,
    logout,
    obterUsuarioAtual,
} from '@/api/autenticacao/autenticacao.fetch';
import { UsuarioDTO } from '@/schemas/autenticacao.schema';
import { ApiError } from '@/api/ApiError';

const AutenticacaoContext = createContext<IAutenticacaoContextType | undefined>(
    undefined,
);

export const AutenticacaoProvider = ({ children }: { children: ReactNode }) => {
    const [usuario, setUsuario] = useState<UsuarioDTO | null>(null);
    const [carregando, setCarregando] = useState<boolean>(true);

    /*
        A cada renderização:
            Estado de usuário mudou?
            SIM -> existe usuário (TRUE) ou não existe usuário (FALSE)
            NÃO -> mantem o valor anteriormente guardado em cache
    */
    const estaAutenticado = useMemo(() => !!usuario, [usuario]);

    const autenticar: IAutenticacaoContextType['autenticar'] = async (data) => {
        try {
            const response = await login(data);
            setUsuario(response);

            //          Definir cookie do usuário - Verificar se vai usar SSR
            //             document.cookie = `${NOME_COOKIE_USUARIO}=${encodeURIComponent(JSON.stringify({
            //                 id: resposta.usuario.id,
            //                 username: resposta.usuario.username,
            //             }))}; path=/; samesite=lax`;
        } catch (err) {
            if (err instanceof ApiError) {
                console.error(`Erro ${err.status}: ${err.message}`);
            } else {
                console.error('Erro desconhecido ou de rede:', err);
            }
        }
    };

    const desconectar: IAutenticacaoContextType['desconectar'] = async () => {
        try {
            await logout();

            //          Remover cookie do usuário - Verificar se vai usar SSR
            //          document.cookie = `${NOME_COOKIE_USUARIO}=; path=/; max-age=0; samesite=lax`;
        } catch (err) {
            if (err instanceof ApiError) {
                console.error(`Erro ${err.status}: ${err.message}`);
            } else {
                console.error('Erro desconhecido ou de rede:', err);
            }
        }
    };

    useEffect(() => {
        const carregarUsuario = async () => {
            try {
                const response = await obterUsuarioAtual();
                setUsuario(response);
            } catch (err) {
                if (err instanceof ApiError) {
                    console.error(`Erro ${err.status}: ${err.message}`);

                    if (err.status === 401 || err.status === 403) {
                        setUsuario(null);
                    }
                } else {
                    console.error('Erro desconhecido ou de rede:', err);
                }
            } finally {
                setCarregando(false);
            }
        };
        carregarUsuario();
    }, []);

    return (
        <AutenticacaoContext.Provider
            value={{
                usuario,
                estaAutenticado,
                carregando,

                autenticar,
                desconectar,
            }}
        ></AutenticacaoContext.Provider>
    );
};

export const useAutenticacao = () => {
    const contexto = useContext(AutenticacaoContext);

    if (!contexto)
        throw new Error(
            'useAutenticacao deve ser usado dentro de AutenticacaoProvider',
        );

    return contexto;
};
