import { UsuarioTypeDTO } from '@/schemas/autenticacao.schema';
import { BriefcaseBusinessIcon, User2 } from 'lucide-react';
import Image from 'next/image';
import React, { ReactNode } from 'react';

interface ImagemUsuarioProps {
    username: string;
    role: UsuarioTypeDTO;
    fotoPerfil?: string | null;
    type: 'SMALL' | 'LARGE';
}

export const ImagemUsuario = ({
    username,
    role,
    fotoPerfil,
    type,
}: ImagemUsuarioProps) => {
    const size = type === 'SMALL' ? 'size-8' : 'size-16';

    const AvatarDefault: Record<UsuarioTypeDTO, ReactNode> = {
        RUDIERO: <User2 className={`${size} text-amber-600`} />,
        PARCEIRO: (
            <BriefcaseBusinessIcon className={`${size} text-amber-600`} />
        ),
        ADMINISTRADOR: <User2 className={`${size} text-amber-600`} />,
        MODERADOR: <User2 className={`${size} text-amber-600`} />,
    };

    if (!fotoPerfil)
        return (
            <div className="bg-white flex items-center justify-center size-full ring-2 ring-amber-600 rounded-full">
                {AvatarDefault[role]}
            </div>
        );

    return (
        <Image
            src={fotoPerfil}
            alt={`Foto de perfil de @${username}`}
            fill
            className="rounded-full object-cover ring-2 ring-amber-600"
        />
    );
};
