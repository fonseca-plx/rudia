'use client';

import { useState } from 'react';
import { Secao } from './Utils';

interface SecoesPerfilProps {
    secoes: Secao[];
}

export function SecoesPerfil({ secoes }: SecoesPerfilProps) {
    const secao = secoes[0];

    return (
        <section
            className="px-6 md:px-16 lg:px-42 mt-8"
            aria-label="Conteúdo do perfil"
        >
            <nav aria-label="Seções do perfil">
                <ol
                    className="flex gap-1 border-b border-zinc-200 dark:border-zinc-800"
                    role="tablist"
                >
                    <li key={secao.id} role="presentation">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={true}
                            aria-controls={`painel-${secao.id}`}
                            id={`aba-${secao.id}`}
                            className={`
                                        relative px-4 py-3 text-sm font-medium cursor-pointer transition-colors duration-150
                                        ${
                                            true
                                                ? 'text-amber-600 dark:text-amber-400'
                                                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                                        }
                                    `}
                        >
                            {secao.label}
                            {true && (
                                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-600 dark:bg-amber-400 rounded-t-full" />
                            )}
                        </button>
                    </li>
                </ol>
            </nav>

            <div
                id={`painel-${secao.label}`}
                role="tabpanel"
                aria-labelledby={`aba-${secao.label}`}
                className="mt-6"
            >
                {secao.conteudo}
            </div>
        </section>
    );
}
