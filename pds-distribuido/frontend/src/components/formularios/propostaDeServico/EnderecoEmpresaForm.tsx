import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function EnderecoEmpresaForm() {
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>CNPJ</Label>
          <Input placeholder="Digite o CNPJ" />
        </div>
        <div className="space-y-2">
          <Label>Razão Social</Label>
          <Input placeholder="Digite a Razão Social" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>CEP</Label>
          <Input placeholder="Digite o CEP" />
        </div>
        <div className="space-y-2">
          <Label>Endereço</Label>
          <Input placeholder="Rua / Avenida" />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label>Número</Label>
          <Input placeholder="Nº" />
        </div>
        <div className="space-y-2 col-span-2">
          <Label>Cidade</Label>
          <Input placeholder="Sua cidade" />
        </div>
        <div className="space-y-2">
          <Label>Estado</Label>
          <Input placeholder="UF" />
        </div>
      </div>
    </>
  );
}
