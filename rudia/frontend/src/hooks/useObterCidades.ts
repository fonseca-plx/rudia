import { obterCidades } from '@/api/cidade/cidade.fetch';
import { Cidade } from '@/api/cidade/types';
import { useEffect, useState } from 'react';

// Observação: no momento apenas uma função para obter todas as cidades, futuramente colocar filtros
export function useObterCidades() {
    const [cidades, setCidades] = useState<Cidade[]>([]);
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
                const cidades = resposta.result;

                localStorage.setItem('cidades', JSON.stringify(cidades));
                setCidades(cidades);
            } catch {
                setErro('Ocorreu um erro ao buscar as cidades');
            } finally {
                setCarregando(false);
            }
        }

        carregarCidades();
    }, []);

    return { cidades, carregando, erro };
}
