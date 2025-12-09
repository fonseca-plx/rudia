import { RegistroDTO } from "@/lib/utils/schemas/autenticacao.schema";
import { useForm } from "react-hook-form";

// TIPO DO CONTEXTO DE CADASTRO
export type TipoContextoCadastro = {
    formulario: ReturnType<typeof useForm<RegistroDTO>>;
    secao: 1 | 2;
    setSecaoAtual: (secao: 1 | 2) => void;
}

// DADOS INICIAIS DO FORMULÁRIO DE REGISTRO
export const dadosIniciaisRegistro: RegistroDTO = {
    username: '',
    email: '',
    nome: '',
    password: '',
    confirmPassword: '',
};