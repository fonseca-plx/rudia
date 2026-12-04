import { useEffect, useState } from "react";
import { obterServicoPorId } from "@/api/servico/servico.fetch";
import type { ServicoCompletoDTO } from "@/schemas/servico.schema";

export function useServicoPorId(id: number | null) {
	const [servico, setServico] = useState<ServicoCompletoDTO | null>(null);
	const [carregando, setCarregando] = useState(true);
	const [erro, setErro] = useState<string | null>(null);

	useEffect(() => {
		if (!id) {
			setServico(null);
			setCarregando(false);
			setErro(null);
			return;
		}

		const carregarServico = async () => {
			try {
				setServico(null);
				setCarregando(true);
				setErro(null);

				const resposta = await obterServicoPorId(id);

				setServico(resposta);
			} catch (_err) {
				setErro("Ocorreu um erro ao buscar o serviço");
			} finally {
				setCarregando(false);
			}
		};

		void carregarServico();
	}, [id]);

	return { servico, carregando, erro };
}
