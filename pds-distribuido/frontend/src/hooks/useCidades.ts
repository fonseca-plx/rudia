import { useEffect, useState } from 'react';
import { fetchCidadesGET } from '@/api/requisicaoCidade';
import { Cidade } from '@/types/InterfacesRequisicao';

export function useFetchCidades() {
    const [cidades, setCidades] = useState<Cidade[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCidadesGET()
            .then(setCidades)
            .finally(() => setLoading(false));
    }, []);

    return { cidades, loading };
}
