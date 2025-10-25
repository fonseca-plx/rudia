'use client'

import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar"
import { Calendar as ICalendar } from "lucide-react"
import { isBefore, isAfter } from "date-fns"

interface InputCalendarioProps {
    data: Date | undefined;
    setData: React.Dispatch<React.SetStateAction<Date | undefined>>;
    label: string;
    minData?: Date;
    maxData?: Date;
}

export default function InputCalendario({ data, setData, label, minData, maxData }: InputCalendarioProps) {
    return (
        <Popover>
            <PopoverTrigger className="bg-gray-100 border-none focus-visible:ring-0 focus:outline-none cursor-pointer" asChild>
                <div
                    className={`flex items-center justify-center gap-2 h-9 px-4 py-2 has-[>svg]:px-3 ${data ? "text-amber-500" : "text-gray-500"} font-normal rounded-md`}
                >
                    <ICalendar className="w-4 h-4" />
                    {data ? data.toLocaleDateString() : label}
                </div>
            </PopoverTrigger>
            <PopoverContent className="w-auto overflow-hidden p-0">
                <Calendar
                    mode="single"
                    selected={data}
                    captionLayout="dropdown"
                    onSelect={(dataSelecionada: Date | undefined) => setData(dataSelecionada)}
                    disabled={(data: Date) => {
                        if (minData && isBefore(data, minData)) return true
                        if (maxData && isAfter(data, maxData)) return true
                        return false
                    }}
                />
            </PopoverContent>
        </Popover>
    )
}