"use client";

import { useState } from "react";
import { criarViagem } from "@/api/viagem/viagem.fetch";
import type { CriarViagemRequestDTO } from "@/schemas/viagem.schema";

export function useSalvarViagem() {
	const [carregando, setCarregando] = useState(false);

	async function salvar(viagem: CriarViagemRequestDTO) {
		setCarregando(true);

		try {
			await criarViagem(viagem);
		} finally {
			setCarregando(false);
		}
	}

	return { salvar, carregando };
}
