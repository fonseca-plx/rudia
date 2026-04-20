import {
    FiltrosServico,
    obterServicosPorCategoria,
} from '@/api/servico/servico.fetch';
import { ServicosCategoriaResponseDTO } from '@/schemas/servico.schema';
import { useEffect, useState } from 'react';

export function useServicosPorCategoria(
    filtros: FiltrosServico,
    bloqueado?: boolean,
) {
    const [servicos, setServicos] = useState<
        ServicosCategoriaResponseDTO | undefined
    >(undefined);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    useEffect(() => {
        if (bloqueado) return;
        if (!filtros.categoria || !filtros.destino || !filtros.viajantes)
            return;

        async function carregarServicos() {
            try {
                setCarregando(true);
                setErro(null);
                setServicos(undefined);

                const resposta = await obterServicosPorCategoria({
                    ...filtros,
                });

                setServicos(resposta);
            } catch {
                setErro('Erro ao obter serviços');
            } finally {
                setCarregando(false);
            }
        }

        carregarServicos();
    }, [{ ...filtros }, bloqueado]);

    return { servicos, carregando, erro };
}
