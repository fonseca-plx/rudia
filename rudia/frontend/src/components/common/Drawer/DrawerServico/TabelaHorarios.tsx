'use client';

import { HorarioFuncionamentoDTO } from '@/schemas/servico.schema';
import { obterStatusHoje } from '../utils';

interface TabelaHorariosProps {
    horarios: HorarioFuncionamentoDTO[];
}

export default function TabelaHorarios({ horarios }: TabelaHorariosProps) {
    return (
        <div className="p-6 space-y-8">
            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Horários de funcionamento
                </h3>

                <ul className="space-y-1">
                    {horarios.map((horario) => {
                        const status = obterStatusHoje(horario);
                        const ehHoje = status !== null;

                        return (
                            <li
                                key={horario.id}
                                className={`flex justify-between items-center gap-2 py-1.5 text-sm ${
                                    ehHoje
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