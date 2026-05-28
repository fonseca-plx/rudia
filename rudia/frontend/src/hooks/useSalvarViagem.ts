import { criarViagem } from '@/api/viagem/viagem.fetch';
import { CriarViagemRequestDTO } from '@/schemas/viagem.schema';
import { useState } from 'react';

export function useSalvarViagem() {
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);

    async function salvar(viagem: CriarViagemRequestDTO) {
        setCarregando(true);
        setErro(null);

        try {
            const resposta = await criarViagem(viagem);
            return resposta;
        } catch (error) {
            setErro('Erro ao salvar a viagem personalizada');
        } finally {
            setCarregando(false);
        }
    }

    return { salvar, carregando, erro };
}
