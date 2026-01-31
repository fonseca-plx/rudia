'use client';

import { BarraPesquisa } from '../../common/BarraPesquisa/BarraPesquisa';
import { Logo } from '../../common/Logo/Logo';
import { ActiveLink } from '../../common/ActiveLink/ActiveLink';
import { ImagemUsuario } from '../../common/ImagemUsuario/ImagemUsuario';
import { usePathname } from 'next/navigation';

export default function Header() {
    const pathname = usePathname();
    const isHome = pathname === '/';

    return (
        <header
            className={`
			${
                isHome
                    ? 'absolute top-0 left-0 right-0 z-50'
                    : 'fixed top-0 left-0 right-0 z-50'
            }
			mx-4 md:mx-16 lg:mx-60 flex items-center justify-between m-auto mt-2 py-2.5 px-5 rounded-2xl
			bg-white
		`}
        >
            {/* Esquerda — Logo */}
            <div className="flex">
                <Logo />
            </div>

            {/* Centro — Pesquisa + Nav */}
            <div className="flex items-center gap-10">
                <BarraPesquisa />

                <nav className="flex items-center gap-5">
                    <ActiveLink href="/viagem-personalizada">Criar Viagem</ActiveLink>
                    <ActiveLink href="#">Descobrir</ActiveLink>
                    <ActiveLink href="#">Comunidade</ActiveLink>
                </nav>
            </div>

            {/* Direita — Usuário */}
            <div className="flex">
                <ImagemUsuario />
            </div>
        </header>
    );
}
