import { HorarioFuncionamentoDTO } from '@/schemas/servico.schema';

// Types
export type AbaDrawerViagem = 'visao-geral' | 'servicos';
export type AbaDrawerServico = 'visao-geral' | 'horarios';

// TABS para as Seções do Drawer
export const ABAS_VIAGEM: { id: AbaDrawerViagem; rotulo: string }[] = [
    { id: 'visao-geral', rotulo: 'Visão geral' },
    { id: 'servicos', rotulo: 'Serviços' },
];
export const ABAS_SERVICO: { id: AbaDrawerServico; rotulo: string }[] = [
    { id: 'visao-geral', rotulo: 'Visão geral' },
    { id: 'horarios', rotulo: 'Horários' },
];

export const URL_IMAGEM_CAPA = '/imagens/informativos/comunidade.png'; // Temporário

// Classes de Estilo
const CLASSE_ABA_BASE = 'flex-1 pb-3 text-sm font-semibold';
export const CLASSE_ABA_ATIVA = `${CLASSE_ABA_BASE} text-amber-600 border-b-2 border-amber-600`;
export const CLASSE_ABA_INATIVA = `${CLASSE_ABA_BASE} text-gray-500 hover:text-gray-800 transition-colors`;

// Seção de Horários dos Serviços
const DIA_SEMANA_INDEX: Record<string, number> = {
    DOM: 0,
    SEG: 1,
    TER: 2,
    QUA: 3,
    QUI: 4,
    SEX: 5,
    SAB: 6,
};

const converterParaMinutos = (horario: string): number => {
    const [hora, minuto] = horario.split(':').map(Number);
    return hora * 60 + minuto;
};

export const obterStatusHoje = (
    horario: HorarioFuncionamentoDTO,
): 'aberto' | 'fechado' | null => {
    const hoje = new Date();
    const diaAtual = hoje.getDay();
    const minutosAgora = hoje.getHours() * 60 + hoje.getMinutes();

    if (DIA_SEMANA_INDEX[horario.dia_semana] !== diaAtual) return null;

    const abertura = converterParaMinutos(horario.hora_abertura);
    const fechamento = converterParaMinutos(horario.hora_fechamento);

    return minutosAgora >= abertura && minutosAgora <= fechamento
        ? 'aberto'
        : 'fechado';
};
