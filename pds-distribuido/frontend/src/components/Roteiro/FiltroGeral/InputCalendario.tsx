'use client';

import {
    Popover,
    PopoverTrigger,
    PopoverContent,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Calendar as ICalendar } from 'lucide-react';
import { isBefore, isAfter, startOfDay } from 'date-fns';
import { RoteiroPOST } from '@/types/InterfacesRequisicao';
import { EtapasType, SetAtributo } from '@/app/roteiro/context/types';

interface InputCalendarioProps {
    data: Date | null;
    setData: SetAtributo;
    label: string;
    minData: Date | null;
    maxData: Date | null;
    etapaAtual: EtapasType;
}

export default function InputCalendario({
    data,
    setData,
    label,
    minData,
    maxData,
    etapaAtual,
}: InputCalendarioProps) {
    const campoPorLabel: Record<string, keyof RoteiroPOST['etapa1']> = {
        Ida: 'data_partida',
        Volta: 'data_retorno',
    };

    const campo = campoPorLabel[label];
    const hoje = startOfDay(new Date());
    const desabilitado = etapaAtual === 3;

    return (
        <Popover>
            <PopoverTrigger asChild>
                <div
                    className={`flex items-center justify-center gap-2 h-9 px-4 py-2 rounded-md 
                    ${
                        desabilitado
                            ? 'opacity-50 cursor-not-allowed'
                            : 'cursor-pointer'
                    }
                    ${
                        data ? 'text-amber-500' : 'text-gray-500'
                    } bg-gray-100 border-none focus-visible:ring-0 focus:outline-none`}
                    onClick={(e) => desabilitado && e.preventDefault()}
                >
                    <ICalendar className="w-4 h-4" />
                    {data ? new Date(data).toLocaleDateString() : label}
                </div>
            </PopoverTrigger>
            {!desabilitado && (
                <PopoverContent className="w-auto overflow-hidden p-0">
                    <Calendar
                        mode="single"
                        selected={data || undefined}
                        captionLayout="dropdown"
                        onSelect={(dataSelecionada: Date | undefined) =>
                            setData('etapa1', campo, dataSelecionada ?? null)
                        }
                        disabled={(data: Date) => {
                            const dia = startOfDay(data);
                            return (
                                !!isBefore(dia, hoje) ||
                                !!(minData && isBefore(data, minData)) ||
                                !!(maxData && isAfter(data, maxData))
                            );
                        }}
                    />
                </PopoverContent>
            )}
        </Popover>
    );
}
