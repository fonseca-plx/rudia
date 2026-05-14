'use client';

import Image from 'next/image';

interface HeroPerfilProps {
    src?: string;
    alt?: string;
}

export function HeroPerfil({
    src = '/imagens/informativos/lazer.png',
    alt = 'Imagem de capa do perfil',
}: HeroPerfilProps) {
    return (
        <figure className="relative w-full h-52" aria-label="Hero">
            <Image
                src={src}
                alt={alt}
                fill
                sizes="100vw"
                className="object-cover"
                priority
            />
        </figure>
    );
}
