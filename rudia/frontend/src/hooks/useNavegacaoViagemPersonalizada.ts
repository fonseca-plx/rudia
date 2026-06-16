'use client';

import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada';
import { Etapa1Schema } from '@/schemas/viagem.schema';
import { useEffect } from 'react';
import { z } from 'zod';

export function useNavegacaoEtapas() {
    const {
        state: { etapa, viagem, erros },
        resetEtapasServico,
        atualizarEtapa,
        setErros,
    } = useViagemPersonalizada();

    const { cidade_destino, dias, viajantes_adultos } = viagem;

    useEffect(() => {
        resetEtapasServico();
    }, [cidade_destino, dias, viajantes_adultos, resetEtapasServico]);

    const avancar = () => {
        if (etapa >= 6) return;

        const resultado = Etapa1Schema.safeParse({
            cidade_destino,
            dias,
            viajantes_adultos,
        });

        if (etapa === 1) {
            if (!resultado.success) {
                const treeErrors = z.treeifyError(resultado.error);

                setErros({
                    ...erros,
                    cidade_destino:
                        treeErrors.properties?.cidade_destino?.errors ?? [],
                    dias: treeErrors.properties?.dias?.errors ?? [],
                    viajantes_adultos:
                        treeErrors.properties?.viajantes_adultos?.errors ?? [],
                });
                return;
            }

            setErros({
                ...erros,
                cidade_destino: [],
                dias: [],
                viajantes_adultos: [],
            });
        }

        atualizarEtapa(etapa + 1);
    };

    const voltar = () => {
        if (etapa <= 1) return;
        atualizarEtapa(etapa - 1);
    };

    return {
        podeAvancar: etapa < 6,
        podeVoltar: etapa > 1,
        avancar,
        voltar,
    };
}
