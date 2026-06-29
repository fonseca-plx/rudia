'use client';

import { criarViagem } from '@/api/viagem/viagem.fetch';
import { CriarViagemRequestDTO } from '@/schemas/viagem.schema';
import { useState } from 'react';

export function useSalvarViagem() {
    const [carregando, setCarregando] = useState(false);

    async function salvar(viagem: CriarViagemRequestDTO) {
        setCarregando(true);

        try {
            await criarViagem(viagem);
        } catch (err) {
            throw err;
        } finally {
            setCarregando(false);
        }
    }

    return { salvar, carregando };
}
