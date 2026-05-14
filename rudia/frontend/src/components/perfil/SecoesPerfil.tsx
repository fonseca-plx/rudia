'use client';

import { useState } from 'react';
import { Secao } from './Utils';

interface SecoesPerfilProps {
    secoes: Secao[];
    secaoPadraoId?: string;
}

export function SecoesPerfil({ secoes, secaoPadraoId }: SecoesPerfilProps) {
    const [secaoAtiva, setSecaoAtiva] = useState(secaoPadraoId ?? secoes[0]?.id);

    const secaoAtual = secoes.find((s) => s.id === secaoAtiva);

    return (
        <section
            className="px-6 md:px-16 lg:px-36 mt-8"
            aria-label="Conteúdo do perfil"
        >
            <nav aria-label="Seções do perfil">
                <ol
                    className="flex gap-1 border-b border-zinc-200 dark:border-zinc-800"
                    role="tablist"
                >
                    {secoes.map((secao) => {
                        const estaAtiva = secaoAtiva === secao.id;
                        return (
                            <li key={secao.id} role="presentation">
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={estaAtiva}
                                    aria-controls={`painel-${secao.id}`}
                                    id={`aba-${secao.id}`}
                                    onClick={() => setSecaoAtiva(secao.id)}
                                    className={`
                                        relative px-4 py-3 text-sm font-medium cursor-pointer transition-colors duration-150
                                        ${
                                            estaAtiva
                                                ? 'text-amber-600 dark:text-amber-400'
                                                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                                        }
                                    `}
                                >
                                    {secao.label}
                                    {estaAtiva && (
                                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-600 dark:bg-amber-400 rounded-t-full" />
                                    )}
                                </button>
                            </li>
                        );
                    })}
                </ol>
            </nav>

            <div
                id={`painel-${secaoAtiva}`}
                role="tabpanel"
                aria-labelledby={`aba-${secaoAtiva}`}
                className="mt-6"
            >
                {secaoAtual?.conteudo}
            </div>
        </section>
    );
}