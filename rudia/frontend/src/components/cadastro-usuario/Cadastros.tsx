"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { registroPropostaParceria } from "@/api/registro/proposta-parceria.fetch";
import { registroRudiero } from "@/api/registro/registro-rudiero.fetch";
import { handlerFormErrors } from "@/lib/forms";
import {
	type PropostaParceriaRequestDTO,
	PropostaParceriaRequestSchema,
} from "@/schemas/proposta-parceria.schema";
import {
	type RegistroRudieroRequestDTO,
	RegistroRudieroRequestSchema,
} from "@/schemas/registro-rudiero.schema";
import CadastroParceiro from "./CadastroParceiro";
import CadastroRudiero from "./CadastroRudiero";
import SelecaoForm from "./SelecaoForm";

type TelaType = "SELECAO" | "RUDIERO" | "PARCEIRO";
type ErroType = { type: "RUDIERO" | "PARCEIRO"; erro: string };

export default function Cadastros() {
	const [tela, setTela] = useState<TelaType>("SELECAO");
	const [erro, setErro] = useState<ErroType | null>(null);

	const router = useRouter();

	const rudieroForm = useForm<RegistroRudieroRequestDTO>({
		resolver: zodResolver(RegistroRudieroRequestSchema),
		defaultValues: {
			username: "",
			nome: "",
			email: "",
			data_nascimento: "",
			password: "",
			password_confirm: "",
		},
	});

	const parceiroForm = useForm<PropostaParceriaRequestDTO>({
		resolver: zodResolver(PropostaParceriaRequestSchema),
		defaultValues: {
			username: "",
			nome: "",
			email: "",
			cnpj: "",
			password: "",
			password_confirm: "",
		},
	});

	const handleRudieroSubmit = async (data: RegistroRudieroRequestDTO) => {
		try {
			await registroRudiero({ ...data });

			router.push("/login");
		} catch (err) {
			if (handlerFormErrors(err, rudieroForm)) {
				return;
			}

			setErro({
				type: "RUDIERO",
				erro: "Estamos enfrentando problemas para realizar seu cadastro.",
			});
		}
	};

	const handleParceiroSubmit = async (data: PropostaParceriaRequestDTO) => {
		try {
			await registroPropostaParceria({
				...data,
				cnpj: data.cnpj.replace(/\D/g, ""), // Remover formatação do CNPJ
			});

			router.push("/login");
		} catch (err) {
			if (handlerFormErrors(err, parceiroForm)) {
				return;
			}

			setErro({
				type: "PARCEIRO",
				erro: "Estamos enfrentando problemas para realizar seu cadastro.",
			});
		}
	};

	const voltar = () => {
		rudieroForm.reset();
		parceiroForm.reset();
		setTela("SELECAO");
	};

	if (tela === "RUDIERO")
		return CadastroRudiero({
			form: rudieroForm,
			handleSubmit: handleRudieroSubmit,
			voltar,
			erro: erro?.type === "RUDIERO" ? erro.erro : null,
		});

	if (tela === "PARCEIRO") {
		return CadastroParceiro({
			form: parceiroForm,
			handleSubmit: handleParceiroSubmit,
			voltar,
			erro: erro?.type === "PARCEIRO" ? erro.erro : null,
		});
	}

	return SelecaoForm({ setTela });
}
