'use client';

import { useState } from 'react';
import { registroRudiero } from '@/api/registro/registro-rudiero.fetch';
import { registroPropostaParceria } from '@/api/registro/proposta-parceria.fetch';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import SelecaoForm from './SelecaoForm';
import {
    RegistroRudieroRequestDTO,
    RegistroRudieroRequestSchema,
} from '@/schemas/registro-rudiero.schema';
import {
    PropostaParceriaRequestDTO,
    PropostaParceriaRequestSchema,
} from '@/schemas/proposta-parceria.schema';
import CadastroRudiero from './CadastroRudiero';
import CadastroParceiro from './CadastroParceiro';

export default function Cadastros() {
    const [tela, setTela] = useState<'SELECAO' | 'RUDIERO' | 'PARCEIRO'>(
        'SELECAO',
    );
    const router = useRouter();

    const rudieroForm = useForm<RegistroRudieroRequestDTO>({
        resolver: zodResolver(RegistroRudieroRequestSchema),
    });

    const parceiroForm = useForm<PropostaParceriaRequestDTO>({
        resolver: zodResolver(PropostaParceriaRequestSchema),
    });

    const gerarUsername = (email: string) => {
        const baseUsername = email.split('@')[0];
        const randomSuffix = Math.random().toString(36).substring(2, 8);
        return `${baseUsername}${randomSuffix}`;
    };

    const handleRudieroSubmit = async (data: RegistroRudieroRequestDTO) => {
        try {
            // Ajustar dados para a API
            await registroRudiero({
                ...data,
                username: gerarUsername(data.email),
            });
            router.push('/login');
        } catch (error) {
            console.error(error);
        }
    };

    const handleParceiroSubmit = async (data: PropostaParceriaRequestDTO) => {
        try {
            // Ajustar dados para a API
            await registroPropostaParceria({
                ...data,
                username: gerarUsername(data.email),
                cnpj: data.cnpj.replace(/\D/g, ''), // Remover formatação do CNPJ
            });
            router.push('/login');
        } catch (error) {
            console.error(error);
        }
    };

    const voltar = () => {
        rudieroForm.reset();
        parceiroForm.reset();
        setTela('SELECAO');
    };

    if (tela === 'RUDIERO')
        return CadastroRudiero({
            form: rudieroForm,
            handleSubmit: handleRudieroSubmit,
            voltar,
        });

    if (tela === 'PARCEIRO') {
        return CadastroParceiro({
            form: parceiroForm,
            handleSubmit: handleParceiroSubmit,
            voltar,
        });
    }

    return SelecaoForm({ setTela });
}
