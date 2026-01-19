import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function FaixaPrecoForm() {
  return (
    <div className="text-center space-y-4">
      <Label className="text-lg font-semibold block">Faixa de Preço</Label>
      <p className="text-xs text-gray-500">
        Defina um preço mínimo e máximo para os serviços
      </p>
      <div className="grid grid-cols-2 gap-4">
        <Input placeholder="Preço mínimo (R$)" />
        <Input placeholder="Preço máximo (R$)" />
      </div>
    </div>
  );
}
