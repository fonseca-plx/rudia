'use client';

import { AvatarPerfil } from './AvatarPerfil';
import { InfoPerfil } from './InfoPerfil';
import { SocialLinks } from './SocialLinks';

interface HeaderPerfilProps {
    nome?: string | null;
    username?: string | null;
    fotoPerfil?: string | null;
    redesSociais?: {
        instagram?: string | null;
        facebook?: string | null;
        x?: string | null;
        tiktok?: string | null;
    };
}

export function HeaderPerfil({
    nome,
    username,
    fotoPerfil,
    redesSociais = {},
}: HeaderPerfilProps) {
    return (
        <section
            className="flex flex-col items-center sm:flex-row sm:justify-between sm:items-center gap-4 px-6 md:px-16 lg:px-36"
            aria-label="Informações do usuário"
        >
            <div className="flex gap-5 items-center">
                <AvatarPerfil fotoPerfil={fotoPerfil} nome={nome} />
                <InfoPerfil nome={nome} username={username} />
            </div>

            <div className="m-auto mt-5 md:m-0">
                <SocialLinks urls={redesSociais} />
            </div>
        </section>
    );
}
