'use client';

import { Form } from '@/components/ui/form';
import FormCadastroParte1 from './FormularioParte1';
import FormCadastroParte2 from './FormulárioParte2';
import CaixaMensagens from '@/components/common/CaixaMensagens/CaixaMensagens';
import Image from 'next/image';
import Link from 'next/link';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useCadastro } from '@/contexts/ContextoCadastro/ContextoCadastro';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAutenticacao } from '@/contexts/ContextoAutenticacao/ContextoAutenticacao';
import { MensagensGerais } from '@/types/geral';
import { RegistroDTO, RegistroSchema } from '@/schemas/autenticacao.schema';

interface FormularioCadastroProps {
    className?: string;
}

// DADOS INICIAIS DO FORMULÁRIO DE REGISTRO
export const dadosIniciaisRegistro: RegistroDTO = {
    username: '',
    email: '',
    nome: '',
    password: '',
    password_confirm: '',
};

export default function FormularioCadastro({
    className,
}: FormularioCadastroProps) {
    // Estado para guarda mensagens gerais de sucesso ou falha sem corelação direta com os campos do formulário
    const [mensagensGerais, setMensagensGerais] =
        useState<MensagensGerais | null>(null);

    const { secao, setSecao, setCarregando } = useCadastro();
    const { registro } = useAutenticacao();

    const formulario = useForm<RegistroDTO>({
        resolver: zodResolver(RegistroSchema),
        defaultValues: dadosIniciaisRegistro,
        mode: 'onBlur',
    });

    const router = useRouter();

    const cadastrar = async (dados: RegistroDTO) => {
        setMensagensGerais(null);

        try {
            setCarregando(true);
            const resposta = await registro(dados);

            if (!resposta.sucesso) {
                const mensagens = resposta.mensagens;

                // Respostas de erros vindo do backend relacionadas as validações dos campos do formulário (ZOD)
                Object.keys(mensagens).forEach((chave) => {
                    if (chave in formulario.getValues()) {
                        formulario.setError(chave as keyof RegistroDTO, {
                            type: 'manual',
                            message:
                                mensagens[chave as keyof RegistroDTO].join(
                                    '\n',
                                ),
                        });
                    }
                });

                // Respostas de erros gerais vindos do backend sem relação direta com os campos do formulário (SERVIDOR)
                if (mensagens.geral) {
                    setMensagensGerais({
                        sucesso: false,
                        mensagens: { geral: mensagens.geral },
                    });
                }

                setSecao(1);

                return;
            }

            router.replace('/login');
        } catch {
            setCarregando(false);
            setMensagensGerais({
                sucesso: false,
                mensagens: {
                    geral: [
                        'Houve um erro inesperado. Tente novamente mais tarde...',
                    ],
                },
            });
        } finally {
            setCarregando(false);
        }
    };

    return (
        <Form {...formulario}>
            <div
                className={`flex flex-col w-sm md:w-md lg:w-lg p-4 space-y-5 ${className}`}
            >
                <div className="flex flex-col gap-6 mb-6">
                    <div className="m-auto">
                        <Image
                            src="/imagens/logo.png"
                            alt="Logo Rudiá"
                            width={150}
                            height={75}
                        />
                    </div>
                    <div className="flex flex-col items-start">
                        <span className="text-3xl font-bold">Cadastre-se</span>
                        <p className="text-sm text-muted-foreground">
                            Aproveite as vantagens
                        </p>
                    </div>
                </div>

                <form
                    onSubmit={formulario.handleSubmit(cadastrar)}
                    className="flex flex-col space-y-5"
                >
                    {mensagensGerais && (
                        <CaixaMensagens mensagens={mensagensGerais} />
                    )}

                    {secao === 1 ? (
                        <FormCadastroParte1 formulario={formulario} />
                    ) : (
                        <FormCadastroParte2 formulario={formulario} />
                    )}
                </form>

                <p className="text-[12px] mt-4">
                    Ao criar uma conta, você concorda com a nossa{' '}
                    <Link href="#" className="text-amber-600">
                        Política de Privacidade
                    </Link>{' '}
                    e os nossos{' '}
                    <Link href="#" className="text-amber-600">
                        Termos de Uso
                    </Link>
                    .
                </p>
            </div>
        </Form>
    );
}
