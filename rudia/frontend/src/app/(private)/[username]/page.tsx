'use client';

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
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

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
    }, [carregando, router, usuario?.username, username]);

    if (carregando) {
        return (
            <div className="flex justify-center items-center w-full h-screen">
                <Spinner className="size-16 text-amber-600" />
            </div>
        );
    }

    const tabs = [
        {
            id: 'viagens',
            label: 'Minhas Viagens',
            conteudo: <div>Viagens Aqui</div>,
        },
    ];

    return (
        <main>
            {toastAtivo && <Toast config={toastAtivo} />}

            <HeroPerfil />

            <div>
                <HeaderPerfil
                    nome={usuario?.nome}
                    username={usuario?.username}
                    fotoPerfil={usuario?.foto_perfil}
                    redesSociais={{
                        instagram: usuario?.url_instagram,
                        facebook: usuario?.url_facebook,
                        x: usuario?.url_x,
                        tiktok: usuario?.url_tiktok,
                    }}
                />
            </div>

            <SecoesPerfil secoes={tabs} secaoPadraoId="viagens" />
        </main>
    );
}
