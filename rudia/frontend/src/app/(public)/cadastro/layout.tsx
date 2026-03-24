'use client';

import { CadastroProvider } from "@/contexts/ContextoCadastro/ContextoCadastro";

export default function LayoutCadastro({ children }: { children: React.ReactNode }) {
    return (
        <CadastroProvider>
            {children}
        </CadastroProvider>
    );
}