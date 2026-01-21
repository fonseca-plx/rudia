import { obterCidades } from '@/api/cidades/cidadesFetch';
import { RespostaCidades } from '@/types/cidadeEstado';
import { useEffect, useState } from 'react';

// Observação: no momento apenas uma função para obter todas as cidades, futuramente colocar filtros
export function useObterCidades() {
    const [cidades, setCidades] = useState<RespostaCidades>({
        count: 0,
        results: [],
    });
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    useEffect(() => {
        async function carregarCidades() {
            try {
                const cache = localStorage.getItem('cidades');

                if (cache) {
                    setCidades(JSON.parse(cache));
                    return;
                }

                const resposta = await obterCidades();
                localStorage.setItem('cidades', JSON.stringify(resposta));
                setCidades(resposta);
            } catch {
                setErro('Erro ao obter cidades');
            } finally {
                setCarregando(false);
            }
        }

        carregarCidades();
    }, []);

    return { cidades, carregando, erro };
}
