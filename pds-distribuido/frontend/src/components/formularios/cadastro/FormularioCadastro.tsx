'use client';

import { Form } from '@/components/ui/form';
import {
    RegistroDTO,
    RegistroSchema,
} from '@/lib/utils/schemas/autenticacao.schema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import CampoFormulario from '@/components/common/Field';
import {
    ChevronDown,
    EyeIcon,
    EyeOff,
    IdCard,
    LockKeyhole,
    Mail,
    User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useState } from 'react';
import FormCadastroParte1 from './FormularioParte1';
import FormCadastroParte2 from './FormulárioParte2';

const dadosIniciaisRegistro: RegistroDTO = {
    username: '',
    email: '',
    nome: '',
    password: '',
    confirmPassword: '',
};

export default function FormularioCadastro() {
    const formulario = useForm({
        resolver: zodResolver(RegistroSchema),
        defaultValues: dadosIniciaisRegistro,
        mode: 'onBlur',
    });

    const iconClass = 'text-muted-foreground w-4 h-4';

    let parte = 2; 

    return (
        <Form {...formulario}>
            <div className="flex flex-col w-sm md:w-md lg:w-lg p-4 space-y-5">
                <div className="flex flex-col items-center gap-6 mb-6">
                    <Image
                        src="/logo.png"
                        alt="Logo Rudiá"
                        width={200}
                        height={100}
                    />
                    <p className="text-2xl font-bold">
                        Cadastre-se é aproveite as vantagens
                    </p>
                </div>

                {parte === 1 ? (
                    <FormCadastroParte1 formulario={formulario} />
                ) : (
                    <FormCadastroParte2 formulario={formulario} />
                )}

                <p className="text-[12px] mt-4">
                    Ao criar uma conta, você concorda com a nossa{' '}
                    <Link href="#" className="text-amber-600">
                        Política de Privacidade
                    </Link>{' '}
                    e os nosso{' '}
                    <Link href="#" className="text-amber-600">
                        Termos de Uso
                    </Link>
                    .
                </p>
            </div>
        </Form>
    );
}
