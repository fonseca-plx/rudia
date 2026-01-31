import { obterServicoPorId } from "@/api/servicos/servicosFetch";
import { ServicoCompleto } from "@/types/servico";
import { useEffect, useState } from "react";

export function useServicoPorId(id: number | null) {
    const [servico, setServico] = useState<ServicoCompleto | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setServico(null);
            return;
        }

        async function carregarServico() {
            try {
                setServico(null);
                setCarregando(true);
                setErro(null);

                const resposta = await obterServicoPorId(id!);

                setServico(resposta);
            } catch {
                setErro('Erro ao obter serviço');
            } finally {
                setCarregando(false);
            }
        }

        carregarServico();
    }, [id]);

    return { servico, carregando, erro };
}