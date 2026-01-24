import { API_BASE_URL } from "@/api/apiConfig";

export interface PropostaServicoDTO {
  categoria: string;
  endereco: {
    cep: string;
    logradouro: string;
    numero: string;
    bairro: string;
    localidade: string;
    uf: string;
    cnpj: string;
    razaoSocial: string;
  };
  fotos: string[];
  faixaPreco: { min: string; max: string };
  horarios: { inicio: string; fim: string; dias: string[] };
  descricao: string;
  tags: string[];
}

export const criarPropostaServico = async (data: PropostaServicoDTO) => {
  try {
    const response = await fetch(`${API_BASE_URL}/propostas-servico/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw result;
    return { sucesso: true, data: result };
  } catch (error) {
    return { sucesso: false, error };
  }
};
