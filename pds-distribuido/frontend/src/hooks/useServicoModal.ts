import { useEffect, useState } from 'react';
import { fetchServicoModalGET } from '@/api/requisicoesServico';
import { ServicoModal } from '@/types/InterfacesRequisicao';

export function useFetchServicoModal(servicoSelecionado: number | null) {
    const [servico, setServico] = useState<ServicoModal | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!servicoSelecionado) {
            setServico(null);
            return;
        }

        setLoading(true);

        fetchServicoModalGET(servicoSelecionado)
            .then((response) => {
                setServico(response || null);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [servicoSelecionado]);

    return { servico, loading };
}
