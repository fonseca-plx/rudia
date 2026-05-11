'use client';

import CaixaMensagem from '@/components/common/CaixaMensagem/CaixaMensage';
import Header from '@/components/layout/Header';
import ConteudoEtapaAtual from '@/components/viagem-personalizada/Etapas';
import IndicadorEtapas from '@/components/viagem-personalizada/IndicadorEtapas';
import {
    useViagemPersonalizada,
    ViagemPersonalizadaProvider,
} from '@/contexts/ContextoViagemPersonalizada';

export default function PaginaCriarViagemPersonalizada() {
    const {
        state: { etapa, erros },
    } = useViagemPersonalizada();

    const errosPorEtapa: Record<number, string[]> = {
        1: [...erros.cidade_destino, ...erros.dias, ...erros.viajantes_adultos],
        2: [...erros.hospedagem],
        3: [...erros.transporte],
        4: [...erros.alimentacao],
        5: [...erros.lazer],
        6: [],
    };

    return (
        <>
            <IndicadorEtapas />
            <CaixaMensagem mensagens={errosPorEtapa[etapa]} status="ERRO" />
            <ConteudoEtapaAtual />
        </>
    );
}
