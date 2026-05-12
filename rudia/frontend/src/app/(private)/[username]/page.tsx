'use client';

import Toast from '@/components/common/Toast/Toast';
import { ToastKey } from '@/components/common/Toast/types';
import { useAutenticacao } from '@/contexts/ContextoAutenticacao';
import { Check } from 'lucide-react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const TOASTS: Record<string, ToastKey> = {
    'viagem-salva': {
        title: 'Viagem Salva!',
        texto: 'Sua viagem foi salva em seu perfil.',
        icone: <Check className="w-6 h-6" />,
        type: 'success',
    },
};

export default function UserProfilePage() {
    const { usuario, carregando } = useAutenticacao();
    const { username } = useParams<{ username: string }>();
    const [toastAtivo, setToastAtivo] = useState<ToastKey | null>(null);

    // Roteamento dinâmico para o perfil do usuário
    const router = useRouter();
    const searchParams = useSearchParams();
    const toast = searchParams.get('toast');
    const toastConfig = toast ? (TOASTS[toast] ?? null) : null;

    useEffect(() => {
        if (!toastConfig || !username || toastAtivo) return;

        setToastAtivo(toastConfig);
        router.replace(`/${username}`);
    }, [router, toastAtivo, toastConfig, username]);

    useEffect(() => {
        if (carregando) return;

        if (!usuario?.username) return router.replace('/login');

        if (usuario.username !== username)
            router.replace(`/${usuario.username}`);
    }, [carregando, router, usuario?.username, username]);

    if (carregando) return <div>Carregando...</div>;

    return (
        <div>
            {/* Toast de notificação */}
            {toastAtivo && <Toast config={toastAtivo} />}

            <div>
                {/* Os componentes da página do usuário aqui */}
                Minha Conta
            </div>
        </div>
    );
}
