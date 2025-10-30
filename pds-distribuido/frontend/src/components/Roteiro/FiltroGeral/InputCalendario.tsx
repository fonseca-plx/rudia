'use client'

import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar"
import { Calendar as ICalendar } from "lucide-react"
import { isBefore, isAfter } from "date-fns"
import { RoteiroPOST } from "@/lib/utils/InterfacesRequisicao";

interface InputCalendarioProps {
    data: Date | null;
    setData: <
        E extends keyof RoteiroPOST, 
        C extends keyof RoteiroPOST[E]
    >(etapa: E, campo: C, valor: RoteiroPOST[E][C]) => void;

    label: string;
    minData: Date | null;
    maxData: Date | null;
}

export default function InputCalendario({ data, setData, label, minData, maxData }: InputCalendarioProps) {
    const campoPorLabel: Record<string, keyof RoteiroPOST["etapa1"]> = {
        "Ida": "data_partida",
        "Volta": "data_retorno"
    }

    const campo = campoPorLabel[label];

    return (
        <Popover>
            <PopoverTrigger className="bg-gray-100 border-none focus-visible:ring-0 focus:outline-none cursor-pointer" asChild>
                <div
                    className={`flex items-center justify-center gap-2 h-9 px-4 py-2 has-[>svg]:px-3 ${data && "text-amber-500"} "text-gray-500" font-normal rounded-md`}
                >
                    <ICalendar className="w-4 h-4" />
                    {data ? data.toLocaleDateString() : label}
                </div>
            </PopoverTrigger>
            <PopoverContent className="w-auto overflow-hidden p-0">
                <Calendar
                    mode="single"
                    selected={data || undefined}
                    captionLayout="dropdown"
                    onSelect={(dataSelecionada: Date | undefined) => setData("etapa1", campo, dataSelecionada ?? null)}
                    disabled={(data: Date) => !!(minData && isBefore(data, minData)) || !!(maxData && isAfter(data, maxData))}
                />
            </PopoverContent>
        </Popover>
    )
}