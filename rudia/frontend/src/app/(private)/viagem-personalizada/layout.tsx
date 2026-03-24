'use client'

import Header from "@/components/layout/Header/Header"
import { ViagemPersonalizadaProvider } from "@/contexts/ContextoViagemPersonalizada/ContextoViagemPersonalizada"

export default function ViagemPersonalizadaLayout({ children }: { children: React.ReactNode }) {
    return (
        <ViagemPersonalizadaProvider>
            <Header />
            {children}
        </ViagemPersonalizadaProvider>
    )
}