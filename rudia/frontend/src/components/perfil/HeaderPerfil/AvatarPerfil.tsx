'use client';

import { ImagemUsuario } from '@/components/common/ImagemUsuario/ImagemUsuario';
import { UsuarioTypeDTO } from '@/schemas/autenticacao.schema';

interface AvatarPerfilProps {
    username: string;
    role: UsuarioTypeDTO;
    fotoPerfil?: string | null;
}

export function AvatarPerfil({ ...props }: AvatarPerfilProps) {
    return (
        <figure className="w-32 h-32 -mt-8 relative">
            <ImagemUsuario {...props} type="LARGE" />
        </figure>
    );
}
