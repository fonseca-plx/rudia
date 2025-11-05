
import { ServicoModal } from "./interfacesRequisicao";

export const formatarCEP = (cep?: string) => {
    const numeros = cep?.replace(/\D/g, "");
    return `${numeros?.slice(0, 5)}-${numeros?.slice(5, 8)}`;
}

export const montarEndereco = ({ endereco, cidade }: ServicoModal) => {
    return `${endereco?.logradouro}, ${endereco?.numero}, ${cidade?.nome} - ${cidade?.estado.sigla}, ${formatarCEP(endereco?.cep)}`;
}
