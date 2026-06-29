'use client';

import Link from 'next/link';
import { IconesRedesSociais, SocialLink } from '../Utils';

interface SocialLinksProps {
    urls: Partial<
        Record<
            'instagram' | 'facebook' | 'x' | 'tiktok',
            string | null | undefined
        >
    >;
}

export function SocialLinks({ urls }: SocialLinksProps) {
    const redes: SocialLink[] = (
        Object.entries(urls) as [string, string | null | undefined][]
    )
        .filter(([, url]) => Boolean(url))
        .map(([key, url]) => ({
            nome: IconesRedesSociais[key]?.label ?? key,
            url: url!,
            icone: IconesRedesSociais[key]?.icone,
        }));

    if (redes.length === 0) return null;

    return (
        <ol className="flex items-center gap-2" aria-label="Redes sociais">
            {redes.map((rede) => (
                <li key={rede.nome}>
                    <Link
                        href={rede.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Perfil no ${rede.nome}`}
                        className="
                            flex items-center justify-center
                            w-12 h-12 rounded-full
                            text-amber-600
                            border-2 border-amber-200 dark:border-amber-800
                            hover:bg-amber-100 dark:hover:bg-amber-950
                            transition-colors duration-150
                        "
                    >
                        {rede.icone}
                    </Link>
                </li>
            ))}
        </ol>
    );
}
