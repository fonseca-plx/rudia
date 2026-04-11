'use client';

import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import CampoFormularioPadrao from '@/components/common/CamposFormularios/CampoFormularioPadrao';
import CaixaMensagens from '@/components/common/CaixaMensagens/CaixaMensagens';
import Image from 'next/image';
import Link from 'next/link';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { EyeIcon, EyeOff, Mail } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAutenticacao } from '@/contexts/ContextoAutenticacao/ContextoAutenticacao';
import { MensagensGerais } from '@/types/geral';
import { LoginDTO, LoginSchema } from '@/schemas/autenticacao.schema';

const dadosIniciaisLogin: LoginDTO = {
    email: '',
    password: '',
};

interface FormularioLoginProps {
    className?: string;
}

export default function FormularioLogin({ className }: FormularioLoginProps) {
    const [senhaBloqueada, setSenhaBloqueada] = useState<boolean>(true);
    const [carregando, setCarregando] = useState<boolean>(false);

    // Estado para guarda mensagens gerais de sucesso ou falha sem corelação direta com os campos do formulário
    const [mensagensGerais, setMensagensGerais] =
        useState<MensagensGerais | null>(null);

    const { login } = useAutenticacao();

    const router = useRouter();
    const searchParams = useSearchParams();
    const redirectUrl = searchParams.get('redirect');

    const { register, handleSubmit, formState: { errors } } = useForm<LoginDTO>({
        resolver: zodResolver(LoginSchema),
        defaultValues: dadosIniciaisLogin,
    });

    const logar = async (dados: LoginDTO) => {
        setMensagensGerais(null);

        try {
            setCarregando(true);
            const resposta = await login(dados);

            if (!resposta.sucesso) {
                const mensagens = resposta.mensagens;

                // Respostas de erros vindo do backend relacionadas as validações dos campos do formulário (ZOD)
                Object.keys(mensagens).forEach((chave) => {
                    if (chave in formulario.getValues()) {
                        formulario.setError(chave as keyof LoginDTO, {
                            type: 'manual',
                            message:
                                mensagens[chave as keyof LoginDTO].join('\n'),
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

                return;
            }

            router.replace(redirectUrl ?? '/');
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

    const textClass = 'text-[12px]';
    const iconClass = 'text-muted-foreground w-4 h-4';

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
                        <span className="text-3xl font-bold">Faça Login</span>
                        <p className="text-sm text-muted-foreground">
                            Bem-vindo de volta!
                        </p>
                    </div>
                </div>

                {mensagensGerais && (
                    <CaixaMensagens mensagens={mensagensGerais} />
                )}

                <form
                    onSubmit={formulario.handleSubmit(logar)}
                    className="space-y-4 flex flex-col"
                >
                    {/* CAMPO DE E-MAIL */}
                    <CampoFormularioPadrao<LoginDTO>
                        control={formulario.control}
                        field="email"
                        type="email"
                        label={<p className={textClass}>E-mail</p>}
                        placeholder="Digite seu endereço de e-mail"
                        leftIcon={<Mail className={iconClass} />}
                        className={textClass}
                        carregando={carregando}
                    />

                    {/* CAMPO DE SENHA */}
                    <CampoFormularioPadrao<LoginDTO>
                        control={formulario.control}
                        field="password"
                        type={senhaBloqueada ? 'password' : 'text'}
                        label={<p className={textClass}>Senha</p>}
                        placeholder="Digite sua senha"
                        rightIcon={
                            senhaBloqueada ? (
                                <EyeOff
                                    className={iconClass}
                                    onClick={() => setSenhaBloqueada(false)}
                                />
                            ) : (
                                <EyeIcon
                                    className={iconClass}
                                    onClick={() => setSenhaBloqueada(true)}
                                />
                            )
                        }
                        className={textClass}
                        carregando={carregando}
                    />

                    <Link
                        href="#"
                        className="text-[12px] text-end text-amber-600"
                    >
                        Esqueceu a senha?
                    </Link>

                    {/* BOTÃO DE SUBMIT */}
                    <Button
                        variant="default"
                        size="lg"
                        className="bg-amber-600 hover:bg-amber-700 py-5 cursor-pointer"
                        type="submit"
                        disabled={carregando}
                    >
                        {carregando ? 'Carregando...' : 'Entrar'}
                    </Button>

                    <p className="mb-10 text-[12px]">
                        Não possui uma conta?{' '}
                        <Link
                            href={carregando ? '#' : '/cadastro'}
                            className="text-amber-600"
                        >
                            Criar uma conta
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
                </form>
            </div>
        </Form>
    );
}
