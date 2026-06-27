'use client';
import CaixaMensagem from '@/components/common/CaixaMensagem/CaixaMensage';
import ConteudoEtapaAtual from '@/components/viagem-personalizada/Etapas';
import IndicadorEtapas from '@/components/viagem-personalizada/IndicadorEtapas';
import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada';
import { buscarErrosPorEtapa } from '@/lib/buscar-erros';

export default function PaginaCriarViagemPersonalizada() {
    const {
        state: { etapa, erros, serverErro },
    } = useViagemPersonalizada();

    return (
        <>
            <IndicadorEtapas />
            <CaixaMensagem
                mensagens={
                    buscarErrosPorEtapa({ ...erros, server: serverErro })[etapa]
                }
                status="ERRO"
            />
            <ConteudoEtapaAtual />
        </>
    );
}
