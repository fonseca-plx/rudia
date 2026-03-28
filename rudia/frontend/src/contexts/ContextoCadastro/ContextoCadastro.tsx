import { createContext, useContext, useState } from 'react';
import { TipoContextoCadastro } from './types';

const ContextoCadastro = createContext<TipoContextoCadastro | undefined>(undefined);

export const CadastroProvider = ({ children }: { children: React.ReactNode }) => {
    const [secao, setSecao] = useState<1 | 2>(1);
    const [carregando, setCarregando] = useState<boolean>(false);

    const updateSecao = (secao: 1 | 2) => {
        setSecao(secao);
    }

    const updateCarregando = (carregando: boolean) => {
        setCarregando(carregando);
    }

    return (
        <ContextoCadastro.Provider value={{ secao, setSecao: updateSecao, carregando, setCarregando: updateCarregando }}>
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