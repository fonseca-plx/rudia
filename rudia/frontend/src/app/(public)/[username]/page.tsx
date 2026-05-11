'use client';

import { useAutenticacao } from '@/contexts/ContextoAutenticacao';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

type ToastKey = { texto: string; classes: string };

const TOASTS: Record<string, ToastKey> = {
    'viagem-salva': {
        texto: 'Viagem salva com sucesso!',
        classes: 'border-green-300 bg-green-50 text-green-800',
    },
};

export default function UserProfilePage() {
    const { usuario, carregando } = useAutenticacao();
    const { username } = useParams<{ username: string }>();
    const isMeuPerfil = usuario?.username === username;

    const [mensagemAtiva, setMensagemAtiva] = useState<ToastKey | null>(null);

    // Gerenciar mensagens de toast via query params
    const router = useRouter();
    const searchParams = useSearchParams();
    const toast = searchParams.get('toast');
    const toastConfig = useMemo(() => {
        if (!isMeuPerfil || !toast) return null;
        return TOASTS[toast] ?? null;
    }, [isMeuPerfil, toast]);

    useEffect(() => {
        if (!toastConfig || !username) return;

        setMensagemAtiva(toastConfig);
        router.replace(`/${username}`);
    }, [router, toastConfig, username]);

    useEffect(() => {
        if (!mensagemAtiva) return;

        const timeoutId = setTimeout(() => {
            setMensagemAtiva(null);
        }, 3000);

        return () => clearTimeout(timeoutId);
    }, [mensagemAtiva]);

    if (carregando) return <div>Carregando...</div>;

    return (
        <div>
            {mensagemAtiva && (
                // Criar um componente de toast para mensagens no perfil do usuario
                <div
                    className={`mb-4 rounded-md border px-4 py-3 text-sm ${mensagemAtiva.classes}`}
                >
                    {mensagemAtiva.texto}
                </div>
            )}
            <div>
                {/* Os componentes da página do usuário aqui */}
                {isMeuPerfil ? 'Minha Conta' : `Rota Dinâmica - /${username}`}
            </div>
        </div>
    );
}
