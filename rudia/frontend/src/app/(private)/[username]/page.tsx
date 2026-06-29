'use client';

import Header from '@/components/layout/Header';
import ListaViagens from '@/components/perfil/ConteudoSecoes/ListaViagens';
import ListaServicos from '@/components/perfil/ConteudoSecoes/ListaServicos';
import Toast from '@/components/common/Toast/Toast';
import {
    SESSION_STORAGE_TOAST_KEY,
    ToastKey,
    TOASTS,
} from '@/components/common/Toast/utils';
import { HeaderPerfil } from '@/components/perfil/HeaderPerfil';
import { HeroPerfil } from '@/components/perfil/HeroPerfil';
import { SecoesPerfil } from '@/components/perfil/SecoesPerfil';
import { Spinner } from '@/components/ui/spinner';
import { useAutenticacao } from '@/contexts/ContextoAutenticacao';
import { ReactNode, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { UsuarioTypeDTO } from '@/schemas/autenticacao.schema';
import Logo from '@/components/common/Logo/Logo';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function UserProfilePage() {
    const { usuario, carregando } = useAutenticacao();
    const { username } = useParams<{ username: string }>();
    const [toastAtivo, setToastAtivo] = useState<ToastKey | null>(null);

    const router = useRouter();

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
    }, [carregando, router, usuario, username]);

    const preRenderizacao: Record<
        'CARREGANDO' | 'USUARIO_NÃO_ENCONTRADO',
        ReactNode
    > = {
        CARREGANDO: (
            <div className="flex justify-center items-center w-full h-screen">
                <Spinner className="size-16 text-amber-600" />
            </div>
        ),
        USUARIO_NÃO_ENCONTRADO: (
            <div className="flex flex-col justify-center items-center w-full h-screen space-y-10">
                <Logo width={200} height={200} />
                <h1 className="text-2xl">
                    Não foi possivel acessar esse perfil!
                </h1>
                <Link
                    href="/"
                    className="flex items-center gap-2 bg-amber-600 text-white p-4 rounded-md shadow-md"
                >
                    <ArrowLeft className="size-6" /> Voltar para Home
                </Link>
            </div>
        ),
    };

    if (carregando) return preRenderizacao['CARREGANDO'];

    if (!usuario) return preRenderizacao['USUARIO_NÃO_ENCONTRADO'];

    const secoes: Record<
        UsuarioTypeDTO,
        { id: string; label: string; conteudo: ReactNode }[]
    > = {
        RUDIERO: [
            {
                id: 'Viagens',
                label: 'Minhas Viagens',
                conteudo: <ListaViagens usuarioId={usuario.id} />,
            },
        ],
        PARCEIRO: [
            {
                id: 'Serviços',
                label: 'Meus Serviços',
                conteudo: <ListaServicos usuarioId={usuario.id} />,
            },
        ],
        MODERADOR: [],
        ADMINISTRADOR: [],
    };

    return (
        <main>
            {toastAtivo && <Toast config={toastAtivo} />}

            <Header />

            <HeroPerfil />

            <div>
                <HeaderPerfil
                    nome={usuario.nome}
                    username={usuario.username}
                    fotoPerfil={usuario.foto_perfil}
                    role={usuario.tipo_usuario}
                    redesSociais={{
                        instagram: usuario.url_instagram,
                        facebook: usuario.url_facebook,
                        x: usuario.url_x,
                        tiktok: usuario.url_tiktok,
                    }}
                />
            </div>

            <SecoesPerfil secoes={secoes[usuario.tipo_usuario]} />
        </main>
    );
}
