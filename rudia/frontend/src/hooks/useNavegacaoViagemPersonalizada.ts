'use client';

import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada';
import { CriarViagemRequestSchema } from '@/schemas/viagem.schema';
import { z } from 'zod';

export function useNavegacaoEtapas() {
    const {
        state: { etapa, viagem, erros },
        atualizarEtapa,
        setErros,
    } = useViagemPersonalizada();

    const { cidade_destino, dias, viajantes_adultos } = viagem;

    const Etapa1Schema = CriarViagemRequestSchema.pick({
        cidade_destino: true,
        dias: true,
        viajantes_adultos: true,
    });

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
