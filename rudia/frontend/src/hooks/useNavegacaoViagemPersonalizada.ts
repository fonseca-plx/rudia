'use client';

import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada';

export function useNavegacaoEtapas() {
    const {
        state: { etapa, viagem, error },
        atualizarEtapa,
        setError,
    } = useViagemPersonalizada();

    const { cidade_destino, dias, viajantes_adultos } = viagem;

    const avancar = () => {
        if (etapa >= 6) return;

        const errosEtapa1 = validarEtapa1();

        if (etapa === 1) {
            if (errosEtapa1.length > 0) {
                setError({
                    ...error,
                    1: [...errosEtapa1],
                });
                return;
            }

            setError({
                ...error,
                1: [],
            });
        }

        atualizarEtapa(etapa + 1);
    };

    const voltar = () => {
        if (etapa <= 1) return;
        atualizarEtapa(etapa - 1);
    };

    const validarEtapa1 = () => {
        const errosEtapa1: string[] = [];

        if (!cidade_destino)
            errosEtapa1.push('O destino da viagem não foi selecionado');

        if (!dias) errosEtapa1.push('A duração da viagem não foi informada');

        if (viajantes_adultos < 1)
            errosEtapa1.push(
                'Pelo menos um viajante adulto deve ser adicionado',
            );

        return errosEtapa1;
    };

    return {
        podeAvancar: etapa < 6,
        podeVoltar: etapa > 1,
        avancar,
        voltar,
    };
}
