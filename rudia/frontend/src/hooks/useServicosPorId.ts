import { obterServicoPorId } from '@/api/servico/servico.fetch';
import { ServicoCompleto } from '@/api/servico/types';
import { useEffect, useState } from 'react';

export function useServicoPorId(id: number) {
    const [servico, setServico] = useState<ServicoCompleto | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    useEffect(() => {
        const carregarServico = async () => {
            try {
                setServico(null);
                setCarregando(true);
                setErro(null);

                const resposta = await obterServicoPorId(id);

                setServico(resposta);
            } catch {
                setErro('Ocorreu um erro ao buscar o serviço');
            } finally {
                setCarregando(false);
            }
        };

        carregarServico();
    }, [id]);

    return { servico, carregando, erro };
}
