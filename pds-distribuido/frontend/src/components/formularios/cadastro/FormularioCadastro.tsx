'use client';

import { Form } from '@/components/ui/form';
import Image from 'next/image';
import Link from 'next/link';
import FormCadastroParte1 from './FormularioParte1';
import FormCadastroParte2 from './FormulárioParte2';
import { useCadastro } from '@/app/(public)/cadastro/context/ContextoCadastro';
import { RegistroDTO } from '@/lib/utils/schemas/autenticacao.schema';

interface FormularioCadastroProps {
    className?: string;
}

export default function FormularioCadastro({ className }: FormularioCadastroProps) {
    const { formulario, secao } = useCadastro();

    const cadastrar = (dados: RegistroDTO) => {
        alert(`Cadastrado com sucesso!\n\n${JSON.stringify(dados, null, 2)}`);
    }

    return (
        <Form {...formulario}>
            <div className={`flex flex-col w-sm md:w-md lg:w-lg p-4 space-y-5 ${className}`}>
                <div className="flex flex-col gap-6 mb-6">
                    <div className='m-auto'>
                        <Image
                            src="/logo.png"
                            alt="Logo Rudiá"
                            width={150}
                            height={75}
                        />
                    </div>
                    <div className='flex flex-col items-start'>
                        <span className="text-3xl font-bold">
                            Cadastre-se
                        </span>
                        <p className='text-sm text-muted-foreground'>Aproveite as vantagens</p>
                    </div>
                </div>

                <form
                    onSubmit={formulario.handleSubmit(cadastrar)}
                    className="flex flex-col space-y-5"
                >
                    {secao === 1 ? (
                        <FormCadastroParte1 />
                    ) : (
                        <FormCadastroParte2 />
                    )}
                </form>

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
