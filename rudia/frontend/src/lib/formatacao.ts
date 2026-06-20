import { CidadeParcialDTO } from '@/schemas/cidade-estado.schema';
import { EnderecoDTO } from '@/schemas/servico.schema';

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

// Formatar Data - 00/00/0000
export const formatarData = (isoString: string | null | undefined): string => {
    if (!isoString) return '—';
    return new Date(isoString).toLocaleDateString('pt-BR');
};

// Mascara de Formatação para os Dias da Viagem
export const formatarDias = (valor: number | null): string => {
    if (valor === null) return '';
    return valor.toString();
};

export const converterDias = (valor: string): number | null => {
    const apenasNumeros = valor.replace(/\D/g, '');

    if (!apenasNumeros) return null;

    const numero = Number(apenasNumeros);

    return Math.min(Math.max(numero, 1), 999);
};

// Formatação de CNPJ - 00.000.000/0000-00
export const formatarCNPJ = (value: string) => {
    let v = value.replace(/\D/g, '');
    if (v.length > 14) v = v.slice(0, 14);
    v = v.replace(/^(\d{2})(\d)/, '$1.$2');
    v = v.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
    v = v.replace(/\.(\d{3})(\d)/, '.$1/$2');
    v = v.replace(/(\d{4})(\d)/, '$1-$2');
    return v;
};

// Formatar Faixa de Preço dos Serviços - R$0,00 - R$ 0,00
export const formatarFaixaPreco = (min: number, max: number): string => {
    const fmt = (v: number) =>
        v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    return `${fmt(min)} – ${fmt(max)}`;
};

// Formatar Localização dos Serviços - Natal, RN - Avenida Senador Salgado Filho, nº 1559
export const formatarLocalizacao = (
    cidade: CidadeParcialDTO,
    endereco?: EnderecoDTO,
): string => {
    return `${cidade.nome}, ${cidade.estado_sigla} ${endereco ? `— ${endereco.endereco_completo}` : ''}`;
};

// Formatar Viajantes - X viajante(s)
export const formatarViajantes = (viajantes: number) => {
    return `${viajantes} ${viajantes > 1 ? 'viajantes' : 'viajante'}`;
};

// Formatar Viajantes Adultos/Crianças - X adulto(s), X criança(s)
export const formatarViajantesAdultosCriancas = (
    viajantesAdultos: number,
    viajantesCriancas: number,
) => {
    const adultos = `${viajantesAdultos} ${viajantesAdultos > 1 ? 'adultos' : 'adulto'}`;
    const criancas = `${viajantesCriancas} ${viajantesCriancas > 1 ? 'crianças' : 'criança'}`;

    return `${adultos}, ${criancas}`;
};
