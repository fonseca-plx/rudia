'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import Logo from '@/components/common/Logo/Logo';
import { registroRudiero } from '@/api/registro/registro-rudiero.fetch';
import { registroPropostaParceria } from '@/api/registro/proposta-parceria.fetch';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// Schemas para validação
const rudieroSchema = z.object({
    nome: z.string().min(1, 'Nome é obrigatório'),
    email: z.string().email('E-mail inválido'),
    data_nascimento: z.string().min(1, 'Data de nascimento é obrigatória'),
    password: z.string().min(8, 'Senha deve ter pelo menos 8 caracteres'),
});

const parceiroSchema = z.object({
    nome_empresa: z.string().min(1, 'Nome da empresa é obrigatório'),
    email: z.string().email('E-mail inválido'),
    cnpj: z.string().min(14, 'CNPJ inválido').max(18, 'CNPJ inválido'),
    password: z.string().min(8, 'Senha deve ter pelo menos 8 caracteres'),
});

type RudieroForm = z.infer<typeof rudieroSchema>;
type ParceiroForm = z.infer<typeof parceiroSchema>;

export default function RegisterPage() {
    const [tela, setTela] = useState<'selecao' | 'rudiero' | 'parceiro'>(
        'selecao',
    );
    const router = useRouter();

    const rudieroForm = useForm<RudieroForm>({
        resolver: zodResolver(rudieroSchema),
    });

    const parceiroForm = useForm<ParceiroForm>({
        resolver: zodResolver(parceiroSchema),
    });

    const formatCNPJ = (value: string) => {
        let v = value.replace(/\D/g, '');
        if (v.length > 14) v = v.slice(0, 14);
        v = v.replace(/^(\d{2})(\d)/, '$1.$2');
        v = v.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
        v = v.replace(/\.(\d{3})(\d)/, '.$1/$2');
        v = v.replace(/(\d{4})(\d)/, '$1-$2');
        return v;
    };

    const handleCNPJChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatCNPJ(e.target.value);
        parceiroForm.setValue('cnpj', formatted);
    };

    const handleRudieroSubmit = async (data: RudieroForm) => {
        try {
            // Ajustar dados para a API
            const payload = {
                username:
                    data.email.split('@')[0] +
                    Math.random().toString(36).substring(2, 8), // gerar username único
                email: data.email,
                nome: data.nome,
                password: data.password,
                password_confirm: data.password,
                data_nascimento: data.data_nascimento,
            };
            await registroRudiero(payload);
            router.push('/login');
        } catch (error) {
            console.error(error);
        }
    };

    const handleParceiroSubmit = async (data: ParceiroForm) => {
        try {
            const payload = {
                username:
                    data.email.split('@')[0] +
                    Math.random().toString(36).substring(2, 8),
                email: data.email,
                password: data.password,
                password_confirm: data.password,
                nome: data.nome_empresa,
                cnpj: data.cnpj.replace(/\D/g, ''), // remover formatação
            };
            await registroPropostaParceria(payload);
            router.push('/login');
        } catch (error) {
            console.error(error);
        }
    };

    const voltar = () => setTela('selecao');

    if (tela === 'selecao') {
        return (
            <div className="bg-[#F6F4EE] min-h-screen flex flex-col font-sans text-gray-800">
                <div className="flex-grow flex flex-col items-center justify-center p-6 md:p-12 fade-in">
                    <div className="mb-10 flex justify-center text-5xl font-bold tracking-tighter">
                        <Logo width={120} height={40} />
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold mb-12 text-center text-[#1E4231]">
                        Qual tipo de perfil você gostaria de criar sua conta?
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mb-12">
                        <Card
                            className="bg-white p-10 rounded-2xl border-2 border-transparent hover:border-[#E56C00] hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group cursor-pointer"
                            onClick={() => setTela('parceiro')}
                        >
                            <div className="mb-6 p-5 bg-[#F6F4EE] rounded-full group-hover:bg-[#FFF0E5] transition-colors duration-300">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-16 w-16 text-[#1E4231] group-hover:text-[#E56C00] transition-colors duration-300"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.5"
                                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                                    />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold mb-3 text-[#1E4231]">
                                Parceiro
                            </h2>
                            <p className="text-sm text-gray-600 leading-relaxed mb-8">
                                Ofereça seus serviços e produtos na nossa
                                plataforma e alcance mais clientes.
                            </p>
                            <Button className="w-full bg-white border-2 border-[#E56C00] text-[#E56C00] font-semibold py-3 rounded-full group-hover:bg-[#E56C00] group-hover:text-white transition-all duration-300">
                                Criar conta Parceiro
                            </Button>
                        </Card>

                        <Card
                            className="bg-white p-10 rounded-2xl border-2 border-transparent hover:border-[#E56C00] hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group cursor-pointer"
                            onClick={() => setTela('rudiero')}
                        >
                            <div className="mb-6 p-5 bg-[#F6F4EE] rounded-full group-hover:bg-[#FFF0E5] transition-colors duration-300">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-16 w-16 text-[#1E4231] group-hover:text-[#E56C00] transition-colors duration-300"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.5"
                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                    />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold mb-3 text-[#1E4231]">
                                Rudiero
                            </h2>
                            <p className="text-sm text-gray-600 leading-relaxed mb-8">
                                Crie roteiros, receba ofertas exclusivas e
                                compartilhe suas experiências com a comunidade.
                            </p>
                            <Button className="w-full bg-white border-2 border-[#E56C00] text-[#E56C00] font-semibold py-3 rounded-full group-hover:bg-[#E56C00] group-hover:text-white transition-all duration-300">
                                Criar conta Rudiero
                            </Button>
                        </Card>
                    </div>

                    <div className="mt-auto text-xs text-gray-500 text-center">
                        Ao criar uma conta, você concorda com a nossa{' '}
                        <a
                            href="#"
                            className="font-medium hover:text-[#E56C00] transition-colors"
                        >
                            Política de privacidade
                        </a>{' '}
                        e os nossos{' '}
                        <a
                            href="#"
                            className="font-medium hover:text-[#E56C00] transition-colors"
                        >
                            Termos de uso
                        </a>
                        .
                    </div>
                </div>
            </div>
        );
    }

    if (tela === 'rudiero') {
        return (
            <div className="flex-grow flex items-center justify-center p-6 md:p-12 fade-in">
                <Card className="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100">
                    <Button
                        variant="ghost"
                        onClick={voltar}
                        className="flex items-center text-sm text-gray-500 hover:text-[#E56C00] transition-colors mb-8"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="mr-1"
                        >
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                        Voltar
                    </Button>

                    <h2 className="text-3xl font-bold mb-2 text-[#1E4231]">
                        Cadastro Rudiero
                    </h2>
                    <p className="text-sm text-gray-500 mb-8">
                        Preencha seus dados para começar a explorar.
                    </p>

                    <form
                        onSubmit={rudieroForm.handleSubmit(handleRudieroSubmit)}
                        className="space-y-4"
                    >
                        <div>
                            <Label className="block text-sm font-semibold mb-1.5 text-gray-700">
                                Nome completo
                            </Label>
                            <Input
                                {...rudieroForm.register('nome')}
                                placeholder="Como devemos te chamar?"
                            />
                            {rudieroForm.formState.errors.nome && (
                                <p className="text-red-500 text-xs">
                                    {rudieroForm.formState.errors.nome.message}
                                </p>
                            )}
                        </div>
                        <div>
                            <Label className="block text-sm font-semibold mb-1.5 text-gray-700">
                                E-mail
                            </Label>
                            <Input
                                type="email"
                                {...rudieroForm.register('email')}
                                placeholder="seu@email.com"
                            />
                            {rudieroForm.formState.errors.email && (
                                <p className="text-red-500 text-xs">
                                    {rudieroForm.formState.errors.email.message}
                                </p>
                            )}
                        </div>
                        <div>
                            <Label className="block text-sm font-semibold mb-1.5 text-gray-700">
                                Data de nascimento
                            </Label>
                            <Input
                                id="data-nascimento"
                                type="date"
                                {...rudieroForm.register('data_nascimento')}
                                max={
                                    new Date(
                                        Date.now() -
                                            14 * 365 * 24 * 60 * 60 * 1000,
                                    )
                                        .toISOString()
                                        .split('T')[0]
                                }
                            />
                            <p className="text-xs text-[#E56C00] font-medium mt-1">
                                É necessário ter pelo menos 14 anos.
                            </p>
                            {rudieroForm.formState.errors.data_nascimento && (
                                <p className="text-red-500 text-xs">
                                    {
                                        rudieroForm.formState.errors
                                            .data_nascimento.message
                                    }
                                </p>
                            )}
                        </div>
                        <div>
                            <Label className="block text-sm font-semibold mb-1.5 text-gray-700">
                                Senha
                            </Label>
                            <Input
                                type="password"
                                {...rudieroForm.register('password')}
                                placeholder="Crie uma senha forte"
                            />
                            {rudieroForm.formState.errors.password && (
                                <p className="text-red-500 text-xs">
                                    {
                                        rudieroForm.formState.errors.password
                                            .message
                                    }
                                </p>
                            )}
                        </div>
                        <Button
                            type="submit"
                            className="w-full bg-[#E56C00] hover:bg-[#CC6000] text-white font-semibold py-4 rounded-full transition-colors mt-6 shadow-md hover:shadow-lg"
                        >
                            Concluir Cadastro
                        </Button>
                    </form>
                </Card>
            </div>
        );
    }

    if (tela === 'parceiro') {
        return (
            <div className="flex-grow flex items-center justify-center p-6 md:p-12 fade-in">
                <Card className="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100">
                    <Button
                        variant="ghost"
                        onClick={voltar}
                        className="flex items-center text-sm text-gray-500 hover:text-[#E56C00] transition-colors mb-8"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="mr-1"
                        >
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                        Voltar
                    </Button>

                    <h2 className="text-3xl font-bold mb-2 text-[#1E4231]">
                        Cadastro Parceiro
                    </h2>
                    <p className="text-sm text-gray-500 mb-8">
                        Cadastre sua empresa e conecte-se com viajantes.
                    </p>

                    <form
                        onSubmit={parceiroForm.handleSubmit(
                            handleParceiroSubmit,
                        )}
                        className="space-y-4"
                    >
                        <div>
                            <Label className="block text-sm font-semibold mb-1.5 text-gray-700">
                                Nome da Empresa / Responsável
                            </Label>
                            <Input
                                {...parceiroForm.register('nome_empresa')}
                                placeholder="Nome do seu negócio"
                            />
                            {parceiroForm.formState.errors.nome_empresa && (
                                <p className="text-red-500 text-xs">
                                    {
                                        parceiroForm.formState.errors
                                            .nome_empresa.message
                                    }
                                </p>
                            )}
                        </div>
                        <div>
                            <Label className="block text-sm font-semibold mb-1.5 text-gray-700">
                                E-mail corporativo
                            </Label>
                            <Input
                                type="email"
                                {...parceiroForm.register('email')}
                                placeholder="contato@suaempresa.com"
                            />
                            {parceiroForm.formState.errors.email && (
                                <p className="text-red-500 text-xs">
                                    {
                                        parceiroForm.formState.errors.email
                                            .message
                                    }
                                </p>
                            )}
                        </div>
                        <div>
                            <Label className="block text-sm font-semibold mb-1.5 text-gray-700">
                                CNPJ
                            </Label>
                            <Input
                                id="cnpj-input"
                                {...parceiroForm.register('cnpj')}
                                onChange={handleCNPJChange}
                                value={parceiroForm.watch('cnpj')}
                                placeholder="00.000.000/0000-00"
                                maxLength={18}
                            />
                            {parceiroForm.formState.errors.cnpj && (
                                <p className="text-red-500 text-xs">
                                    {parceiroForm.formState.errors.cnpj.message}
                                </p>
                            )}
                        </div>
                        <div>
                            <Label className="block text-sm font-semibold mb-1.5 text-gray-700">
                                Senha
                            </Label>
                            <Input
                                type="password"
                                {...parceiroForm.register('password')}
                                placeholder="Crie uma senha forte"
                            />
                            {parceiroForm.formState.errors.password && (
                                <p className="text-red-500 text-xs">
                                    {
                                        parceiroForm.formState.errors.password
                                            .message
                                    }
                                </p>
                            )}
                        </div>
                        <Button
                            type="submit"
                            className="w-full bg-[#E56C00] hover:bg-[#CC6000] text-white font-semibold py-4 rounded-full transition-colors mt-6 shadow-md hover:shadow-lg"
                        >
                            Concluir Cadastro
                        </Button>
                    </form>
                </Card>
            </div>
        );
    }

    return null;
}
