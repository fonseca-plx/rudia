import React from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

interface CategoriaNegocioFormProps {
  value: string;
  onChange: (value: string) => void;
}

export default function CategoriaNegocioForm({ value, onChange }: CategoriaNegocioFormProps) {
  return (
    <div className="text-center">
      <Label className="text-lg font-semibold block mb-4">
        Selecione a categoria do seu negócio
      </Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Selecione a Categoria" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="gastronomia">Gastronomia</SelectItem>
          <SelectItem value="lazer">Lazer</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
