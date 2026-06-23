import { obterViagemPorId } from '@/api/viagem/viagem.fetch';
import { ViagemDTO } from '@/schemas/viagem.schema';
import { useEffect, useState } from 'react';

export function useViagemPorId(id: number | null) {
    const [viagem, setViagem] = useState<ViagemDTO | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setViagem(null);
            setCarregando(false);
            setErro(null);
            return;
        }

        const carregarViagem = async () => {
            try {
                setViagem(null);
                setCarregando(true);
                setErro(null);

                const resposta = await obterViagemPorId(id);

                setViagem(resposta.viagem);
            } catch (err) {
                console.error(err);
                setErro('Ocorreu um erro ao buscar o serviço');
            } finally {
                setCarregando(false);
            }
        };

        carregarViagem();
    }, [id]);

    return { viagem, carregando, erro };
}
