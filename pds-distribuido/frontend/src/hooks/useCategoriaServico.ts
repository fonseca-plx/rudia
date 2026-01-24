import { obterCategoriasServicos } from '@/api/servicos/categoriasFetch';
import { CategoriaServico } from '@/types/categoria';
import { useEffect, useState } from 'react';
import { set } from 'zod';

export function useCategoriaServico() {
    const [categorias, setCategorias] = useState<CategoriaServico[]>([]);
    const [carregando, setCarregando] = useState<boolean>(true);
    const [erro, setErro] = useState<string | null>(null);

    useEffect(() => {
        const fetchCategorias = async () => {
            try {
                setCarregando(true);
                setErro(null);
                setCategorias([]);

                const resposta = obterCategoriasServicos();
                setCategorias(await resposta);
            } catch (error) {
                setErro((error as Error).message);
            } finally {
                setCarregando(false);
            }
        };

        fetchCategorias();
    }, []);

    return { categorias, carregando, erro };
}
