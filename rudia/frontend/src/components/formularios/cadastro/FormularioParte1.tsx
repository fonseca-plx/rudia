'use client';

import CampoFormularioPadrao from '@/components/common/CamposFormularios/CampoFormularioPadrao';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

import { UseFormReturn } from 'react-hook-form';
import { IdCard, User } from 'lucide-react';
import { useCadastro } from '@/contexts/ContextoCadastro/ContextoCadastro';
import { RegistroDTO } from '@/schemas/autenticacao.schema';

interface FormularioParte1Props {
    formulario: UseFormReturn<RegistroDTO>;
}

export default function FormCadastroParte1({
    formulario,
}: FormularioParte1Props) {
    const { setSecao, carregando } = useCadastro();

    const avancarParaParte2 = async () => {
        const isValid = await formulario.trigger(['nome', 'username']);

        if (isValid) {
            formulario.clearErrors();
            setSecao(2);
        }
    };

    const textClass = 'text-[12px]';
    const iconClass = 'text-muted-foreground w-4 h-4';

    return (
        <>
            {/* CAMPO DE NOME COMPLETO */}
            <CampoFormularioPadrao<RegistroDTO>
                control={formulario.control}
                field="nome"
                type="text"
                label={<p className={textClass}>Nome de Completo</p>}
                placeholder="Informe seu nome completo"
                leftIcon={<IdCard className={iconClass} />}
                className={textClass}
                carregando={carregando}
            />

            {/* CAMPO DE NOME DE USUÁRIO */}
            <CampoFormularioPadrao<RegistroDTO>
                control={formulario.control}
                field="username"
                type="text"
                label={<p className={textClass}>Nome de Usuário</p>}
                placeholder="Dê um apelido a sua conta"
                leftIcon={<User className={iconClass} />}
                className={textClass}
                carregando={carregando}
            />

            {/* BOTÃO DE CONTINUAR */}
            <Button
                className="bg-amber-600 hover:bg-amber-700 mt-5 py-5 cursor-pointer"
                onClick={avancarParaParte2}
            >
                Continuar
            </Button>

            <p className="mb-10 text-[12px]">
                Já possui uma conta?{' '}
                <Link
                    href={carregando ? '#' : '/login'}
                    className="text-amber-600"
                >
                    Fazer login
                </Link>
            </p>

            <div className="relative text-muted-foreground">
                <div className="border-2"></div>
                <p className="bg-white px-4 text-sm absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    ou continue com
                </p>
            </div>

            <div className="flex justify-center mt-5">
                <Button
                    type="button"
                    variant="outline"
                    className="bg-transparent hover:bg-amber-600 hover:text-white w-40 border border-muted-foreground hover:border-none cursor-pointer gap-3"
                    disabled={carregando}
                >
                    <svg className="h-4 w-4" viewBox="0 0 24 24">
                        <path
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            fill="#4285F4"
                        />
                        <path
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            fill="#34A853"
                        />
                        <path
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                            fill="#FBBC05"
                        />
                        <path
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            fill="#EA4335"
                        />
                    </svg>
                    <span>Google</span>
                </Button>
            </div>
        </>
    );
}
