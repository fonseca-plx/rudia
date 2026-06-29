'use client';

import Header from '@/components/layout/Header';
import { ViagemPersonalizadaProvider } from '@/contexts/ContextoViagemPersonalizada';

export default function LayoutViagemPersonal({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ViagemPersonalizadaProvider>
            <Header />
            <div className="flex flex-col w-fit m-auto my-16">{children}</div>
        </ViagemPersonalizadaProvider>
    );
}
