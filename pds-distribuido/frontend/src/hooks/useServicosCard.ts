import { useEffect, useState } from 'react';
import { fetchServicosCardGET } from '@/api/requisicoesServico';
import {
    CategoriaNome,
    Etapa2,
    ServicoCard,
} from '@/types/InterfacesRequisicao';
import { ProgressoRoteiro, SetAtributo } from '@/app/roteiro/context/types';

export function useFetchServicosCard(
    state: ProgressoRoteiro,
    setAtributo: SetAtributo,
) {
    const [servicos, setServicos] = useState<ServicoCard[]>([]);
    const [loading, setLoading] = useState(false);

    const { etapaAtual, subEtapaAtual } = state.progresso;
    const { etapa1, etapa2 } = state.roteiro;

    useEffect(() => {
        if (etapaAtual !== 2 || !subEtapaAtual) return;

        const carregarServicos = async () => {
            setLoading(true);

            try {
                const response = await fetchServicosCardGET(state);
                const novosServicos = response ?? [];
                setServicos(novosServicos);

                const mapa: Record<CategoriaNome, keyof Etapa2> = {
                    Hospedagem: 'hospedagem',
                    Transporte: 'transporte',
                    Lazer: 'lazer',
                    Alimentação: 'alimentacao',
                };

                const chave = mapa[subEtapaAtual];
                const selecionados = etapa2[chave];

                if (selecionados == null) return;

                const selecionadosArray = Array.isArray(selecionados)
                    ? selecionados
                    : [selecionados];

                const idsValidos = selecionadosArray.filter((id) =>
                    novosServicos.some((servico) => servico.id === id),
                );

                const houveMudanca =
                    idsValidos.length !== selecionadosArray.length ||
                    (!Array.isArray(selecionados) &&
                        idsValidos[0] !== selecionados);

                if (houveMudanca) {
                    const novoValor = Array.isArray(selecionados)
                        ? idsValidos
                        : idsValidos[0] ?? null;
                    setAtributo('etapa2', chave, novoValor);
                }
            } finally {
                setLoading(false);
            }
        };

        carregarServicos();
    }, [etapaAtual, subEtapaAtual, etapa1]);

    return { servicos, loading };
}
