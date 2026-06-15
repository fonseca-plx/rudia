'use client';

import { HorarioFuncionamentoDTO } from '@/schemas/servico.schema';

interface HorariosProps {
    horarios: HorarioFuncionamentoDTO[];
}

const DIA_SEMANA_INDEX: Record<string, number> = {
    DOM: 0,
    SEG: 1,
    TER: 2,
    QUA: 3,
    QUI: 4,
    SEX: 5,
    SAB: 6,
};

function timeToMinutes(time: string): number {
    const [hora, minuto] = time.split(':').map(Number);
    return hora * 60 + minuto;
}

function getStatusHoje(
    horario: HorarioFuncionamentoDTO,
): 'aberto' | 'fechado' | null {
    const hoje = new Date();
    const diaAtual = hoje.getDay();
    const minutosAgora = hoje.getHours() * 60 + hoje.getMinutes();

    if (DIA_SEMANA_INDEX[horario.dia_semana] !== diaAtual) return null;

    const abertura = timeToMinutes(horario.hora_abertura);
    const fechamento = timeToMinutes(horario.hora_fechamento);

    return minutosAgora >= abertura && minutosAgora <= fechamento
        ? 'aberto'
        : 'fechado';
}

export default function Horarios({ horarios }: HorariosProps) {
    return (
        <div className="p-6 space-y-8">
            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Horários de funcionamento
                </h3>

                <ul className="space-y-1">
                    {horarios.map((horario) => {
                        const status = getStatusHoje(horario);
                        const isHoje = status !== null;

                        return (
                            <li
                                key={horario.id}
                                className={`flex justify-between items-center gap-2 py-1.5 text-sm ${
                                    isHoje
                                        ? 'bg-green-300/15 font-semibold rounded-full px-3'
                                        : 'text-gray-600 px-3'
                                }`}
                            >
                                <span className="flex items-center gap-2">
                                    {horario.dia_semana_display}

                                    {status === 'aberto' && (
                                        <span className="bg-green-600 text-white text-[10px] font-semibold py-0.5 px-2 rounded-full tracking-wide">
                                            ABERTO
                                        </span>
                                    )}
                                    {status === 'fechado' && (
                                        <span className="bg-red-500 text-white text-[10px] font-semibold py-0.5 px-2 rounded-full tracking-wide">
                                            FECHADO
                                        </span>
                                    )}
                                </span>

                                <span className="tabular-nums text-gray-700">
                                    {horario.hora_abertura.slice(0, 5)}
                                    {' – '}
                                    {horario.hora_fechamento.slice(0, 5)}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
}
