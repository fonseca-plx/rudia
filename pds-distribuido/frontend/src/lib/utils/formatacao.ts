import { ServicoCompleto, ServicoGET } from "@/types/servico";


// Formatação para Datas no Formato ISO - AAAA-MM-DD
export const formatarDataISO = (data: Date | string | null) => {
    if (!data) return '';
    const d = new Date(data);
    return d.toISOString().split('T')[0];
};

// Formatação de Preço - R$ X,XX
export const formatarPreco = (preco: number | string) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(Number(preco));
};

// Montar Endereço dos Serviços
export const formatarCEP = (cep?: string) => {
    const numeros = cep?.replace(/\D/g, '');
    return `${numeros?.slice(0, 5)}-${numeros?.slice(5, 8)}`;
};

// Montar Endereço Correto!
// export const montarEndereco = ({ endereco, cidade }: ServicoGET) => {
//     return `${endereco.logradouro}, ${endereco.numero}, ${cidade.nome} - ${
//         cidade.estado.sigla
//     }, ${formatarCEP(endereco.cep)}`;
// };

export const montarEndereco = ({ endereco, cidade }: ServicoCompleto) => {
    return `${endereco.logradouro}, ${endereco.numero}, ${cidade.nome} - ${
        cidade.estado_sigla
    }, ${formatarCEP(endereco.cep)}`;
};

// Mascara de Formatação para os Dias da Viagem
export const formatarDias = (valor: number | null): string => {
    if (valor === null) return "";
    return `${valor} ${valor === 1 ? "dia" : "dias"}`;
};

export const converterDias = (valor: string): number | null => {
    const apenasNumeros = valor.replace(/\D/g, "");

    if (!apenasNumeros) return null;

    const numero = Number(apenasNumeros);

    return Math.min(Math.max(numero, 1), 999);
};