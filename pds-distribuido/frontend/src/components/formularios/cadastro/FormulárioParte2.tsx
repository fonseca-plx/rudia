'use client';

import CampoFormulario from '@/components/common/Field';
import { Button } from '@/components/ui/button';
import { RegistroDTO } from '@/lib/utils/schemas/autenticacao.schema';
import {
    ChevronDown,
    ChevronFirst,
    ChevronLeft,
    ChevronUp,
    EyeIcon,
    EyeOff,
    LockKeyhole,
    Mail,
} from 'lucide-react';
import { useState } from 'react';
import { UseFormReturn } from 'react-hook-form';

interface FormCadastroParte2Props {
    formulario: UseFormReturn<RegistroDTO>;
}

export default function FormCadastroParte2({
    formulario,
}: FormCadastroParte2Props) {
    const [senhaBloqueada, setSenhaBloqueada] = useState<boolean>(true);
    const [confirmSenhaBloqueada, setConfirmSenhaBloqueada] =
        useState<boolean>(true);
    const [verRegras, setVerRegras] = useState<boolean>(false);
    const [carregando, setCarregando] = useState<boolean>(false);

    const textClass = 'text-[12px]';
    const iconClass = 'text-muted-foreground w-4 h-4';

    return (
        <>
            <Button
                variant="ghost"
                size="icon-sm"
                className={`hover:bg-transparent cursor-pointer ${textClass}`}
            >
                <div className='flex items-center justify-center gap-2'>
                    <ChevronLeft className={iconClass}/> 
                    <span>Voltar</span>
                </div>
            </Button>
            {/* CAMPO DE E-MAIL */}
            <CampoFormulario<RegistroDTO>
                control={formulario.control}
                field="email"
                type="email"
                label={<p className={textClass}>E-mail</p>}
                placeholder="Digite seu endereço de e-mail"
                leftIcon={<Mail className={iconClass} />}
                className={textClass}
            />

            {/* CAMPO DE SENHA */}
            <CampoFormulario<RegistroDTO>
                control={formulario.control}
                field="password"
                type={senhaBloqueada ? 'password' : 'text'}
                label={<p className={textClass}>Senha</p>}
                placeholder="Senha"
                leftIcon={<LockKeyhole className={iconClass} />}
                rightIcon={
                    senhaBloqueada ? (
                        <EyeOff
                            className={iconClass}
                            onClick={() => {
                                if (!carregando) setSenhaBloqueada(false);
                            }}
                        />
                    ) : (
                        <EyeIcon
                            className={iconClass}
                            onClick={() => {
                                if (!carregando) setSenhaBloqueada(true);
                            }}
                        />
                    )
                }
                className={textClass}
            />

            {/* REGRAS PARA A SENHA */}
            <div>
                <div className="text-muted-foreground flex items-center gap-1 text-[12px]">
                    <span>Regras para Senha</span>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        className="hover:bg-transparent cursor-pointer"
                        onClick={() => setVerRegras(verRegras ? false : true)}
                    >
                        {verRegras ? (
                            <ChevronDown className={iconClass} />
                        ) : (
                            <ChevronUp className={iconClass} />
                        )}
                    </Button>
                </div>
                <ul
                    className={`
                        text-[12px] text-muted-foreground px-2 
                        transition-all duration-300 ease-in-out 
                        ${verRegras ? 'max-h-96' : 'max-h-0'} 
                        overflow-hidden 
                    `}
                >
                    <li>1 Letra Maiúscula</li>
                    <li>1 Letra Minúscula</li>
                    <li>1 Número</li>
                    <li>1 Simbolo Especial (!@#$%&*_+.-)</li>
                </ul>
            </div>

            {/* CAMPO DE CONFIRMAÇÃO DE SENHA */}
            <CampoFormulario<RegistroDTO>
                control={formulario.control}
                field="confirmPassword"
                type={confirmSenhaBloqueada ? 'password' : 'text'}
                label={<p className={textClass}>Confirma Senha</p>}
                placeholder="Confirmar Senha"
                leftIcon={<LockKeyhole className={iconClass} />}
                rightIcon={
                    confirmSenhaBloqueada ? (
                        <EyeOff
                            className={iconClass}
                            onClick={() => {
                                if (!carregando)
                                    setConfirmSenhaBloqueada(false);
                            }}
                        />
                    ) : (
                        <EyeIcon
                            className={iconClass}
                            onClick={() => {
                                if (!carregando) setConfirmSenhaBloqueada(true);
                            }}
                        />
                    )
                }
                className={textClass}
            />

            {/* BOTÃO PARA CRIAR CONTA */}
            <Button
                variant="default"
                className="bg-amber-600 hover:bg-amber-700 py-5 mt-3 mb-7 cursor-pointer"
            >
                Criar Conta
            </Button>
        </>
    );
}
