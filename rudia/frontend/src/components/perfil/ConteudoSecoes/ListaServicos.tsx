'use client';

import { obterViagensRudiero } from '@/api/viagem/viagem.fetch';
import { useEffect } from 'react';

interface ListaServicosProps {
    usuarioId: number;
}

export default function ListaServicos({ usuarioId }: ListaServicosProps) {
    useEffect(() => {
        const exibir = async () => {
            const dados = await obterViagensRudiero(usuarioId);
            console.log(JSON.stringify(dados));
            alert(JSON.stringify(dados));
        };

        exibir();
    }, []);

    return <div>Serviços</div>;
}
