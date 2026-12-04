"use client";

import { useState } from "react";
import type { Secao } from "./Utils";

interface SecoesPerfilProps {
	secoes: Secao[];
}

export function SecoesPerfil({ secoes }: SecoesPerfilProps) {
	const [idSecaoAtiva, setIdSecaoAtiva] = useState(secoes[0]?.id);
	const secaoAtiva =
		secoes.find((secao) => secao.id === idSecaoAtiva) ?? secoes[0];

	if (!secaoAtiva) return null;

	return (
		<section
			className="px-6 md:px-16 lg:px-42 mt-8"
			aria-label="Conteúdo do perfil"
		>
			<nav aria-label="Seções do perfil">
				<ol className="flex gap-1 border-b border-zinc-200 dark:border-zinc-800">
					{secoes.map((secao) => {
						const ativa = secao.id === secaoAtiva.id;

						return (
							<li key={secao.id} role="presentation">
								<button
									type="button"
									role="tab"
									aria-selected={ativa}
									aria-controls={`painel-${secao.id}`}
									id={`aba-${secao.id}`}
									onClick={() => setIdSecaoAtiva(secao.id)}
									className={`relative px-4 py-3 text-sm font-medium cursor-pointer transition-colors duration-150 ${
										ativa
											? "text-amber-600 dark:text-amber-400"
											: "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
									}`}
								>
									{secao.label}
									{ativa && (
										<span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-600 dark:bg-amber-400 rounded-t-full" />
									)}
								</button>
							</li>
						);
					})}
				</ol>
			</nav>

			<div
				id={`painel-${secaoAtiva.id}`}
				role="tabpanel"
				aria-labelledby={`aba-${secaoAtiva.id}`}
				className="mt-6"
			>
				{secaoAtiva.conteudo}
			</div>
		</section>
	);
}
