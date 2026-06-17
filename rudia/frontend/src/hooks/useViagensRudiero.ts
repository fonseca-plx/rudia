import { obterViagensRudiero } from '@/api/viagem/viagem.fetch';
import { ListaViagensRudieroDTO } from '@/schemas/viagem.schema';
import { useEffect, useState } from 'react';

export function useViagensRudiero(id: number) {
    const [viagens, setViagens] = useState<ListaViagensRudieroDTO | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    useEffect(() => {
        const carregarServico = async () => {
            try {
                setViagens(null);
                setCarregando(true);
                setErro(null);

                const resposta = await obterViagensRudiero(id);

                setViagens(resposta);
            } catch (err) {
                console.error(err);
                setErro('Ocorreu um erro ao buscar os seus serviços');
            } finally {
                setCarregando(false);
            }
        };

        carregarServico();
    }, [id]);

    return { viagens, carregando, erro };
}
