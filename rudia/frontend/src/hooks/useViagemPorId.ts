import { useEffect, useState } from "react";
import { obterViagemPorId } from "@/api/viagem/viagem.fetch";
import type { ViagemDTO } from "@/schemas/viagem.schema";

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
			} catch (_err) {
				setErro("Ocorreu um erro ao buscar a viagem");
			} finally {
				setCarregando(false);
			}
		};

		void carregarViagem();
	}, [id]);

	return { viagem, carregando, erro };
}
