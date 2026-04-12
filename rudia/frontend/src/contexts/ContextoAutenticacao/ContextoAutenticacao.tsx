// 'use client';

import { createContext, useMemo, useState } from 'react';
import { IAuthContextType } from './types';
import { autenticar } from '@/api/autenticacao/autenticacao.fetch';
import { UsuarioDetalhe } from '@/api/autenticacao/types';

// import {
//     createContext,
//     useContext,
//     useEffect,
//     useState,
//     ReactNode,
//     useMemo,
// } from 'react';
// import {
//     autenticar,
//     logoutUsuario,
//     refreshToken,
//     registrarRudiero,
//     validarAutenticacao,
// } from '@/api/Authentication/autenticacaoFetch';
// import { NOME_COOKIE_USUARIO } from '@/api/apiConfig';
// import { TipoContextoAutenticacao } from './types';
// import { Usuario } from '@/types/usuario';

// const ContextoAutenticacao = createContext<
//     TipoContextoAutenticacao | undefined
// >(undefined);

// export const AutenticacaoProvider = ({ children }: { children: ReactNode }) => {
//     const [usuario, setUsuario] = useState<Usuario | null>(null);
//     const [carregando, setCarregando] = useState(true);

//     const autenticado = useMemo(() => !!usuario, [usuario]);

//     const login: TipoContextoAutenticacao['login'] = async (data) => {
//         const resposta = await autenticar(data);

//         if (resposta.sucesso && resposta.usuario) {
//             setUsuario(resposta.usuario);

//             // Definir cookie do usuário
//             document.cookie = `${NOME_COOKIE_USUARIO}=${encodeURIComponent(JSON.stringify({
//                 id: resposta.usuario.id,
//                 username: resposta.usuario.username,
//             }))}; path=/; samesite=lax`;
//         }

//         return resposta;
//     };

//     const registro: TipoContextoAutenticacao['registro'] = async (data) => {
//         const resposta = await registrarRudiero(data);
//         return resposta;
//     };

//     const logout = async () => {
//         await logoutUsuario();
//         setUsuario(null);

//         // Remover cookie do usuário
//         document.cookie = `${NOME_COOKIE_USUARIO}=; path=/; max-age=0; samesite=lax`;
//     };

//     const refresh = async () => {
//         const resposta = await refreshToken();

//         if (!resposta.sucesso) {
//             setUsuario(null);
//             return;
//         }

//         const validacao = await validarAutenticacao();
//         if (validacao.sucesso && validacao.usuario) {
//             setUsuario(validacao.usuario);
//         } else {
//             setUsuario(null);
//         }
//     };

//     useEffect(() => {
//         const init = async () => {
//             try {
//                 const resposta = await validarAutenticacao();

//                 if (resposta.sucesso && resposta.usuario) {
//                     setUsuario(resposta.usuario);
//                 } else {
//                     setUsuario(null);
//                 }
//             } catch {
//                 setUsuario(null);
//             } finally {
//                 setCarregando(false);
//             }
//         };

//         init();
//     }, []);

//     return (
//         <ContextoAutenticacao.Provider
//             value={{
//                 usuario,
//                 carregando,
//                 autenticado,

//                 login,
//                 registro,
//                 logout,
//                 refresh,
//             }}
//         >
//             {children}
//         </ContextoAutenticacao.Provider>
//     );
// };

// export const useAutenticacao = (): TipoContextoAutenticacao => {
//     const context = useContext(ContextoAutenticacao);
//     if (!context)
//         throw new Error('useAuteticacao deve ser usado dentro de <AutenticacaoProvider>');
//     return context;
// };

const AuthContext = createContext<IAuthContextType | undefined>(undefined);

const AutenticacaoProvider = () => {
    const [usuario, setUsuario] = useState<UsuarioDetalhe | null>(null);

    /*
        A cada renderização:
            Estado de usuário mudou?
            SIM -> existe usuário (TRUE) ou não existe usuário (FALSE)
            NÃO -> mantem o valor anteriormente guardado em cache
    */
    const autenticado = useMemo(() => !!usuario, [usuario]);

    const login: IAuthContextType['login'] = async (data) => {
        try {
            const resposta = await autenticar(data);
            
            

        } catch (err) {

        }
    };

    return <AuthContext.Provider value={}></AuthContext.Provider>;
};
