'use client';

import { User2Icon } from 'lucide-react';
import Image from 'next/image';

interface AvatarPerfilProps {
    fotoPerfil?: string | null;
    nome?: string | null;
}

export function AvatarPerfil({ fotoPerfil, nome }: AvatarPerfilProps) {
    return (
        <figure className="relative w-32 h-32 -mt-8 shrink-0">
            {fotoPerfil ? (
                <Image
                    src={fotoPerfil}
                    alt={`Foto de perfil de ${nome ?? 'usuário'}`}
                    fill
                    className="rounded-full object-cover ring-4 ring-white dark:ring-zinc-900"
                />
            ) : (
                <div
                    className="bg-amber-600 text-white flex justify-center items-center w-full h-full rounded-full absolute ring-4 ring-white dark:ring-zinc-900 shadow-lg"
                    aria-label="Foto de perfil padrão"
                >
                    <User2Icon className="size-16" />
                </div>
            )}
        </figure>
    );
}
