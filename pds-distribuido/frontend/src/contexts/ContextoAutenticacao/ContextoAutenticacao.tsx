'use client';

import {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
    useMemo,
} from 'react';
import {
    autenticar,
    logoutUsuario,
    refreshToken,
    registrarRudiero,
    validarAutenticacao,
} from '@/api/autenticacao/autenticacaoFetch';
import { TipoContextoAutenticacao } from './types';
import { Usuario } from '@/types/usuario';

const ContextoAutenticacao = createContext<
    TipoContextoAutenticacao | undefined
>(undefined);

export const AutenticacaoProvider = ({ children }: { children: ReactNode }) => {
    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [carregando, setCarregando] = useState(true);

    const autenticado = useMemo(() => !!usuario, [usuario]);

    const login: TipoContextoAutenticacao['login'] = async (data) => {
        const resposta = await autenticar(data);

        if (resposta.sucesso && resposta.usuario) {
            setUsuario(resposta.usuario);
        }

        return resposta;
    };

    const registro: TipoContextoAutenticacao['registro'] = async (data) => {
        const resposta = await registrarRudiero(data);
        return resposta;
    };

    const logout = async () => {
        await logoutUsuario();
        setUsuario(null);
    };

    const refresh = async () => {
        const resposta = await refreshToken();

        if (!resposta.sucesso) {
            setUsuario(null);
            return;
        }

        const validacao = await validarAutenticacao();
        if (validacao.sucesso && validacao.usuario) {
            setUsuario(validacao.usuario);
        } else {
            setUsuario(null);
        }
    };

    useEffect(() => {
        const init = async () => {
            try {
                const resposta = await validarAutenticacao();

                if (resposta.sucesso && resposta.usuario) {
                    setUsuario(resposta.usuario);
                } else {
                    setUsuario(null);
                }
            } catch {
                setUsuario(null);
            } finally {
                setCarregando(false);
            }
        };

        init();
    }, []);

    return (
        <ContextoAutenticacao.Provider
            value={{
                usuario,
                carregando,
                autenticado,

                login,
                registro,
                logout,
                refresh,
            }}
        >
            {children}
        </ContextoAutenticacao.Provider>
    );
};

export const useAutenticacao = (): TipoContextoAutenticacao => {
    const context = useContext(ContextoAutenticacao);
    if (!context)
        throw new Error('useAuteticacao deve ser usado dentro de <AutenticacaoProvider>');
    return context;
};
