import { zodResolver } from '@hookform/resolvers/zod';
import { createContext, useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { dadosIniciaisRegistro, TipoContextoCadastro } from './types';
import { RegistroSchema } from '@/lib/utils/schemas/autenticacao.schema';

const ContextoCadastro = createContext<TipoContextoCadastro | undefined>(undefined);

export const CadastroProvider = ({ children }: { children: React.ReactNode }) => {
    const [secao, setSecao] = useState<1 | 2>(1);

    const formulario = useForm({
        resolver: zodResolver(RegistroSchema),
        defaultValues: dadosIniciaisRegistro,
        mode: 'onBlur',
    });

    const setSecaoAtual = (secao: 1 | 2) => {
        setSecao(secao);
    }

    return (
        <ContextoCadastro.Provider value={{ formulario, secao, setSecaoAtual }}>
            {children}
        </ContextoCadastro.Provider>
    )
}

export const useCadastro = () => {
    const contexto = useContext(ContextoCadastro);

    if (!contexto) {
        throw new Error('useCadastro deve ser usado dentro de um <CadastroProvider>');
    }
    
    return contexto;
}