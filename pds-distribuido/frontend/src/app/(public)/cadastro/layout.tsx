'use client';

import { CadastroProvider } from "./context/ContextoCadastro";

export default function LayoutCadastro({ children }: { children: React.ReactNode }) {
    return (
        <CadastroProvider>
            {children}
        </CadastroProvider>
    );
}