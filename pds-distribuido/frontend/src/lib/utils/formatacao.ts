import { ServicoModal } from '../../types/InterfacesRequisicao';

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

export const montarEndereco = ({ endereco, cidade }: ServicoModal) => {
    return `${endereco.logradouro}, ${endereco.numero}, ${cidade.nome} - ${
        cidade.estado.sigla
    }, ${formatarCEP(endereco.cep)}`;
};
