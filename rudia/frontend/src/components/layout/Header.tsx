'use client';

import Logo from '@/components/common/Logo/Logo';
import { ActiveLink } from '@/components/common/ActiveLink/ActiveLink';
import { ImagemUsuario } from '@/components/common/ImagemUsuario/ImagemUsuario';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useAutenticacao } from '@/contexts/ContextoAutenticacao';

export default function Header() {
    const { usuario, desconectar } = useAutenticacao();
    const router = useRouter();

    return (
        <header className="w-full py-4 bg-white shadow-sm">
            <div className="mx-auto w-full px-4 lg:px-12 flex items-center justify-between">
                {/* Esquerda — Logo */}
                <div className="flex">
                    <Logo width={112} height={30} />
                </div>

                {/* Centro — Nav */}
                <div className="flex items-center gap-10">
                    <nav className="flex items-center gap-5">
                        <ActiveLink href="/viagem-personalizada">
                            Criar Viagem
                        </ActiveLink>
                        <ActiveLink href="#">Descobrir</ActiveLink>
                        <ActiveLink href="#">Comunidade</ActiveLink>
                    </nav>
                </div>

                {/* Direita — Usuário ou Botão de Login */}
                <div className="flex">
                    {usuario ? (
                        <div className='flex items-center gap-3'>
                            <a href={`/${usuario.username}`}>
                                <figure className="relative w-12 h-12">
                                    <ImagemUsuario
                                        username={usuario.username}
                                        role={usuario.tipo_usuario}
                                        fotoPerfil={
                                            usuario.foto_perfil ?? undefined
                                        }
                                        type="SMALL"
                                    />
                                </figure>
                            </a>
                            <Button onClick={desconectar} className='bg-amber-600 hover:bg-amber-700 cursor-pointer'>Sair</Button>
                        </div>
                    ) : (
                        <Button
                            onClick={() => router.push('/login')}
                            className="bg-amber-600 hover:bg-amber-700 cursor-pointer"
                        >
                            Entrar
                        </Button>
                    )}
                </div>
            </div>
        </header>
    );
}
