'use client';

import Toast from '@/components/common/Toast/Toast';
import {
    SESSION_STORAGE_TOAST_KEY,
    ToastKey,
    TOASTS,
} from '@/components/common/Toast/utils';
import { Spinner } from '@/components/ui/spinner';
import { useAutenticacao } from '@/contexts/ContextoAutenticacao';
import { User2Icon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ReactNode, useEffect, useState } from 'react';

export default function UserProfilePage() {
    const { usuario, carregando } = useAutenticacao();
    const { username } = useParams<{ username: string }>();
    const [toastAtivo, setToastAtivo] = useState<ToastKey | null>(null);

    const router = useRouter();

    const obterRedesSociais = () => {
        const redes: { nome: string; url: string; icone: ReactNode }[] = [];

        if (usuario?.url_instagram)
            redes.push({
                nome: 'Instagram',
                url: usuario.url_instagram,
                icone: (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="48"
                        height="48"
                        viewBox="0 0 24 24"
                    >
                        <path
                            fill="currentColor"
                            d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3"
                        />
                    </svg>
                ),
            });

        if (usuario?.url_facebook)
            redes.push({
                nome: 'Facebook',
                url: usuario.url_facebook,
                icone: (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="48"
                        height="48"
                        viewBox="0 0 24 24"
                    >
                        <path
                            fill="currentColor"
                            d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22 22 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.355H7.332v3.209h2.753v8.202z"
                        />
                    </svg>
                ),
            });

        if (usuario?.url_x)
            redes.push({
                nome: 'Twitter',
                url: usuario.url_x,
                icone: (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="48"
                        height="48"
                        viewBox="0 0 24 24"
                    >
                        <path
                            fill="currentColor"
                            d="m17.687 3.063l-4.996 5.711l-4.32-5.711H2.112l7.477 9.776l-7.086 8.099h3.034l5.469-6.25l4.78 6.25h6.102l-7.794-10.304l6.625-7.571zm-1.064 16.06L5.654 4.782h1.803l10.846 14.34z"
                        />
                    </svg>
                ),
            });

        if (usuario?.url_tiktok)
            redes.push({
                nome: 'TikTok',
                url: usuario.url_tiktok,
                icone: (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="48"
                        height="48"
                        viewBox="0 0 16 16"
                    >
                        <path
                            fill="currentColor"
                            d="M8.3 1.01c.75-.01 1.5 0 2.25-.01c.05.89.36 1.8 1.01 2.43c.64.65 1.55.94 2.44 1.04v2.35c-.83-.03-1.66-.2-2.42-.56c-.33-.15-.63-.34-.93-.54c0 1.7 0 3.41-.01 5.1c-.04.82-.31 1.63-.78 2.3c-.75 1.12-2.06 1.85-3.4 1.87c-.82.05-1.65-.18-2.35-.6c-1.16-.69-1.98-1.97-2.1-3.33q-.03-.435 0-.87c.1-1.11.65-2.17 1.49-2.89c.95-.84 2.29-1.24 3.54-1c.01.86-.02 1.73-.02 2.59c-.57-.19-1.24-.13-1.74.22c-.37.24-.64.6-.79 1.02c-.12.3-.09.62-.08.94c.14.96 1.05 1.76 2.01 1.67c.64 0 1.26-.39 1.59-.94c.11-.19.23-.39.24-.62c.06-1.04.03-2.08.04-3.13c0-2.35 0-4.7.01-7.04"
                        />
                    </svg>
                ),
            });

        return redes;
    };

    useEffect(() => {
        if (!username) return;

        const storedToast = sessionStorage.getItem(SESSION_STORAGE_TOAST_KEY);

        if (storedToast && TOASTS[storedToast]) {
            setToastAtivo(TOASTS[storedToast]);
        }

        sessionStorage.removeItem(SESSION_STORAGE_TOAST_KEY);
    }, [username]);

    useEffect(() => {
        if (carregando) return;

        if (!usuario) return router.replace('/login');

        if (usuario.username !== username)
            router.replace(`/${usuario.username}`);
    }, [carregando, router, usuario?.username, username]);

    if (carregando)
        return (
            <div className="flex justify-center items-center w-full h-screen">
                <Spinner className="size-16 text-amber-600" />
            </div>
        );

    return (
        <main>
            {toastAtivo && <Toast config={toastAtivo} />}

            <figure className="relative w-full h-52" aria-label="Hero">
                <Image
                    src="/imagens/informativos/lazer.png"
                    alt="Imagem de capa do perfil"
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority
                />
            </figure>

            <section
                className="flex justify-between px-36"
                aria-label="Informações do usuário"
            >
                <div className="flex gap-5">
                    <figure className="relative w-32 h-32 -mt-8">
                        {usuario?.foto_perfil ? (
                            <Image
                                src={usuario?.foto_perfil}
                                alt="Foto de perfil"
                                fill
                                className="rounded-full object-cover"
                            />
                        ) : (
                            <div className="bg-amber-600 text-white flex justify-center items-center w-full h-full rounded-full absolute">
                                <User2Icon className="size-16" />
                            </div>
                        )}
                    </figure>

                    <div className="mt-5">
                        <h1 className="text-2xl font-bold">
                            {usuario?.nome ?? ''}
                        </h1>
                        <span className="text-muted-foreground text-md">
                            @{usuario?.username ?? ''}
                        </span>
                    </div>
                </div>

                <div className="flex items-center">
                    <ol className="flex items-center gap-3">
                        {obterRedesSociais().map((rede, index) => {
                            return (
                                <li key={index} className="text-amber-600">
                                    <Link href={rede.url}>{rede.icone}</Link>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </section>

            <section className="px-36 mt-10" aria-label="Conteúdo do usuário">
                <nav aria-label="Seções do perfil">
                    <ol className="flex gap-10">
                        <li>
                            <button
                                type="button"
                                className="cursor-pointer font-bold"
                            >
                                Minhas Viagens
                            </button>
                            <div className="w-full h-1 bg-amber-600 rounded-full"></div>
                        </li>
                    </ol>
                </nav>
                <div>{/* Conteudo aqui */}</div>
            </section>
        </main>
    );
}
