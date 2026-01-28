import React from "react";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Horarios {
  inicio: string;
  fim: string;
  dias: string[];
}

interface HorariosDiasSemanaFormProps {
  value: Horarios;
  onChange: (value: Horarios) => void;
  selectedDays: string[];
  toggleDay: (day: string) => void;
}

export default function HorariosDiasSemanaForm({
  value,
  onChange,
  selectedDays,
  toggleDay,
}: HorariosDiasSemanaFormProps) {
  return (
    <div className="text-center space-y-4">
      <Label className="text-lg font-semibold block">
        Horários e Dias da Semana
      </Label>
      <div className="grid grid-cols-2 gap-4">
        <Select value={value.inicio} onValueChange={v => onChange({ ...value, inicio: v })}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="00:00 h" />
          </SelectTrigger>
        </Select>
        <Select value={value.fim} onValueChange={v => onChange({ ...value, fim: v })}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="00:00 h" />
          </SelectTrigger>
        </Select>
      </div>
      <div className="flex justify-between gap-1">
        {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"].map((day) => (
          <button
            key={day}
            type="button"
            onClick={() => toggleDay(day)}
            className={`px-3 py-1 text-xs border rounded-full transition-colors cursor-pointer ${
              selectedDays.includes(day)
                ? "bg-zinc-800 text-white border-zinc-800"
                : "bg-white text-gray-500 border-gray-300"
            }`}
          >
            {day}
          </button>
        ))}
      </div>
    </div>
  );
}
