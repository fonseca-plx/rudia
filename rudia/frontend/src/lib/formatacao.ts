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