import React from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DiaSemanaTypeDTO } from "@/schemas/servico.schema";

export interface HorarioDiaForm {
  dia_semana: DiaSemanaTypeDTO;
  hora_abertura: string;
  hora_fechamento: string;
}

interface HorariosDiasSemanaFormProps {
  value: HorarioDiaForm[];
  onChange: (value: HorarioDiaForm[]) => void;
}

const horariosDisponiveis = Array.from({ length: 24 }, (_, hour) => {
  const hourString = String(hour).padStart(2, "0");
  return `${hourString}:00:00`;
});

const diasSemana: Array<{ value: DiaSemanaTypeDTO; label: string }> = [
  { value: "DOM", label: "Dom" },
  { value: "SEG", label: "Seg" },
  { value: "TER", label: "Ter" },
  { value: "QUA", label: "Qua" },
  { value: "QUI", label: "Qui" },
  { value: "SEX", label: "Sex" },
  { value: "SAB", label: "Sab" },
];

export default function HorariosDiasSemanaForm({
  value,
  onChange,
}: HorariosDiasSemanaFormProps) {
  const selectedDays = value.map((item) => item.dia_semana);

  const toggleDay = (day: DiaSemanaTypeDTO) => {
    if (selectedDays.includes(day)) {
      onChange(value.filter((item) => item.dia_semana !== day));
      return;
    }

    onChange([
      ...value,
      { dia_semana: day, hora_abertura: "", hora_fechamento: "" },
    ]);
  };

  const updateHorario = (
    dia: DiaSemanaTypeDTO,
    patch: Partial<HorarioDiaForm>,
  ) => {
    onChange(
      value.map((item) =>
        item.dia_semana === dia ? { ...item, ...patch } : item,
      ),
    );
  };

  return (
    <div className="text-center space-y-4">
      <Label className="text-lg font-semibold block">
        Horários e Dias da Semana
      </Label>
      <div className="flex justify-between gap-1">
        {diasSemana.map((day) => (
          <button
            key={day.value}
            type="button"
            onClick={() => toggleDay(day.value)}
            className={`px-3 py-1 text-xs border rounded-full transition-colors cursor-pointer ${
              selectedDays.includes(day.value)
                ? "bg-zinc-800 text-white border-zinc-800"
                : "bg-white text-gray-500 border-gray-300"
            }`}
          >
            {day.label}
          </button>
        ))}
      </div>
      {value.length > 0 && (
        <div className="space-y-3">
          {value.map((item) => {
            const diaLabel =
              diasSemana.find((day) => day.value === item.dia_semana)?.label ||
              item.dia_semana;

            return (
              <div
                key={item.dia_semana}
                className="grid grid-cols-[64px_1fr_1fr] items-center gap-3"
              >
                <span className="text-sm font-medium text-gray-700 text-left">
                  {diaLabel}
                </span>
                <Select
                  value={item.hora_abertura}
                  onValueChange={(v) =>
                    updateHorario(item.dia_semana, { hora_abertura: v })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Abertura" />
                  </SelectTrigger>
                  <SelectContent>
                    {horariosDisponiveis.map((horario) => (
                      <SelectItem key={horario} value={horario}>
                        {horario}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select
                  value={item.hora_fechamento}
                  onValueChange={(v) =>
                    updateHorario(item.dia_semana, { hora_fechamento: v })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Fechamento" />
                  </SelectTrigger>
                  <SelectContent>
                    {horariosDisponiveis.map((horario) => (
                      <SelectItem key={horario} value={horario}>
                        {horario}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
