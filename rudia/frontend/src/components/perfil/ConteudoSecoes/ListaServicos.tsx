'use client';

import { obterViagensRudiero } from '@/api/viagem/viagem.fetch';
import { useEffect } from 'react';

interface ListaServicosProps {
    usuarioId: number;
}

export default function ListaServicos({ usuarioId }: ListaServicosProps) {
    return <div>Serviços</div>;
}
