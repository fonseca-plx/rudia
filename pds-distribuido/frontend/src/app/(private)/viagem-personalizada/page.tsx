'use client';

import EtapaFinal from '@/components/viagemPersonalizada/EtapaFinal/EtapaFinal';
import EtapaInicial from '@/components/viagemPersonalizada/EtapaInicial/EtapaInicial';
import AreaServico from '@/components/viagemPersonalizada/EtapaServicos/AreaServico';
import ProgressoViagemPersonalizada from '@/components/viagemPersonalizada/ProgressoViagemPersonalizada/ProgressoViagemPersonalizada';
import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada/ContextoViagemPersonalizada';
import { etapasServico } from '@/types/servico';

export default function PaginaCriarViagemPersonalizada() {
    const { estado } = useViagemPersonalizada();
    const { etapa } = estado;

    const configServicos = etapasServico[etapa];

    function renderizarEtapa(etapa: number) {
        /* FORMULÁRIO DE DADOS INICIAIS (DESTINO, DIAS, QUANTIDADE DE PESSOAS - ADULTOS E CRIANÇAS) */
        if (etapa === 1) {
            return <EtapaInicial />;
        }

        /* ESCOLHA DOS SERVIÇOS - HOSPEDAGEM, LAZER, ALIMENTAÇÃO, TRANSPORTE */
        if (etapa >= 2 && etapa <= 5) {
            return <AreaServico 
                titulo={configServicos.titulo}
                placeholder={configServicos.placeholder}
                categoriaId={configServicos.categoriaId}
            />;
        }

        /* FORMULÁRIO DE DADOS FINAIS (NOME, DESCRIÇÃO E VISIILIDADE) */
        if (etapa === 6) {
            return <EtapaFinal />;
        }

        return null;
    }

    return (
        <main className="flex flex-col w-fit m-auto my-28">
            {/* BARRA DE PROGRESSO + DADOS PARCIAIS (DADOS INICIAIS E VALOR PARCIAL) */}
            <ProgressoViagemPersonalizada />

            {renderizarEtapa(etapa)}
        </main>
    );
}
