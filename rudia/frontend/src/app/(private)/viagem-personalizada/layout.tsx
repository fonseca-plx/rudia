"use client";

import Header from "@/components/layout/Header";
import { ViagemPersonalizadaProvider } from "@/contexts/ContextoViagemPersonalizada";

export default function LayoutViagemPersonal({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ViagemPersonalizadaProvider>
            <div className="flex flex-col w-fit m-auto my-28">
                <Header />
                {children}
            </div>
        </ViagemPersonalizadaProvider>
    );
}
