'use client';

import Header from '@/components/layout/Header';
import { ViagemPersonalizadaProvider } from '@/contexts/ContextoViagemPersonalizada';

export default function ViagemPersonalizadaLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ViagemPersonalizadaProvider>
            <Header />
            {children}
        </ViagemPersonalizadaProvider>
    );
}
