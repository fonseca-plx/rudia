import { obterServicosPorCategoria } from '@/api/servico/servico.fetch';
import { ServicosCard } from '@/types/servico';
import { useEffect, useState } from 'react';

export function useServicosPorCategoria(
    categoria: number | null,
    destino: number | null,
    viajantes: number | null,
    bloqueado: boolean,
) {
    const [servicos, setServicos] = useState<ServicosCard[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    useEffect(() => {
        if (bloqueado) return;
        if (!categoria || !destino || !viajantes) return;

        async function carregarServicos() {
            try {
                setCarregando(true);
                setErro(null);
                setServicos([]);

                const resposta = await obterServicosPorCategoria(
                    categoria,
                    destino,
                    viajantes,
                );

                setServicos(resposta);
            } catch {
                setErro('Erro ao obter serviços');
            } finally {
                setCarregando(false);
            }
        }

        carregarServicos();
    }, [categoria, destino, viajantes, bloqueado]);

    return { servicos, carregando, erro };
}
