"use client";

import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";
import { ApiError } from "@/api/ApiError";
import {
	login,
	logout,
	obterUsuarioAtual,
	refreshToken,
} from "@/api/autenticacao/autenticacao.fetch";
import { encerrarSessao, obterTokens } from "@/api/autenticacao/utils";
import type { UsuarioDTO } from "@/schemas/autenticacao.schema";
import type { IAutenticacaoContextType } from "./types";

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

	const autenticar: IAutenticacaoContextType["autenticar"] = async (data) => {
		const response = await login(data);
		setUsuario(response);
	};

	const desconectar: IAutenticacaoContextType["desconectar"] =
		useCallback(async () => {
			try {
				await logout();
				setUsuario(null);
			} catch (_err) {
				encerrarSessao();
			}
		}, []);

	useEffect(() => {
		const carregarUsuario = async () => {
			if (!obterTokens("ACCESS")) {
				setCarregando(false);
				return;
			}

			let usuarioAtual = null;

			try {
				usuarioAtual = await obterUsuarioAtual();
			} catch (err) {
				// Token Expirado
				if (err instanceof ApiError && err.status === 401) {
					try {
						await refreshToken();
						usuarioAtual = await obterUsuarioAtual();
					} catch {
						await desconectar();
					}
				}
			} finally {
				setUsuario(usuarioAtual?.user ?? null);
				setCarregando(false);
			}
		};

		void carregarUsuario();
	}, [desconectar]);

	return (
		<AutenticacaoContext.Provider
			value={{
				usuario,
				estaAutenticado,
				carregando,

				autenticar,
				desconectar,
			}}
		>
			{children}
		</AutenticacaoContext.Provider>
	);
};

export const useAutenticacao = () => {
	const contexto = useContext(AutenticacaoContext);

	if (!contexto)
		throw new Error(
			"useAutenticacao deve ser usado dentro de AutenticacaoProvider",
		);

	return contexto;
};
