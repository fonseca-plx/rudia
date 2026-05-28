import { UsuarioTypeDTO } from '@/schemas/autenticacao.schema';
import Image from 'next/image';
import React from 'react';

interface ImagemUsuarioProps {
    username: string;
    role: UsuarioTypeDTO;
    fotoPerfil?: string | null;
}

export const ImagemUsuario = ({
    username,
    role,
    fotoPerfil,
}: ImagemUsuarioProps) => {
    const fotoPerfilPadrao: Record<UsuarioTypeDTO, string> = {
        RUDIERO: '/imagens/avatar_padrao/avatar_rudiero_m.png',
        PARCEIRO: '/imagens/avatar_padrao/avatar_parceiro.png',
        MODERADOR: '',
        ADMINISTRADOR: '',
    };

    const fotoPerfilUsuario = !!fotoPerfil
        ? fotoPerfil
        : fotoPerfilPadrao[role];

    return (
        <Image
            src={fotoPerfilUsuario}
            alt={`Foto de perfil de @${username}`}
            fill
            className="rounded-full object-cover ring-4 ring-white dark:ring-zinc-900"
        />
    );
};
