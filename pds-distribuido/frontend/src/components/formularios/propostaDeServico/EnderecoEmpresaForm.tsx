"use client";

import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";


interface Endereco {
  cep: string;
  logradouro: string;
  numero: string;
  bairro: string;
  localidade: string;
  uf: string;
  cnpj: string;
  razaoSocial: string;
}

interface EnderecoEmpresaFormProps {
  value: Endereco;
  onChange: (value: Endereco) => void;
}

export default function EnderecoEmpresaForm({ value, onChange }: EnderecoEmpresaFormProps) {
  const [isLocked, setIsLocked] = useState(false);

  const handleCepBlur = async () => {
    const sanitizedCep = value.cep.replace(/\D/g, "");
    if (sanitizedCep.length !== 8) return;

    try {
      const res = await fetch(`https://viacep.com.br/ws/${sanitizedCep}/json/`);
      const data = await res.json();

      if (data.erro) {
        alert("CEP não encontrado");
        onChange({ ...value, logradouro: "", bairro: "", localidade: "", uf: "" });
        setIsLocked(false);
        return;
      }

      // Preenche o endereço e bloqueia campos
      onChange({
        ...value,
        logradouro: data.logradouro || "",
        bairro: data.bairro || "",
        localidade: data.localidade || "",
        uf: data.uf || "",
      });
      setIsLocked(true);
    } catch (error) {
      console.error(error);
      alert("Erro ao consultar o CEP");
    }
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>CNPJ</Label>
          <Input
            placeholder="Digite o CNPJ"
            value={value.cnpj}
            onChange={(e) => onChange({ ...value, cnpj: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label>Razão Social</Label>
          <Input
            placeholder="Digite a Razão Social"
            value={value.razaoSocial}
            onChange={(e) => onChange({ ...value, razaoSocial: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>CEP</Label>
          <Input
            placeholder="Digite o CEP"
            value={value.cep}
            onChange={(e) => onChange({ ...value, cep: e.target.value })}
            onBlur={handleCepBlur}
          />
        </div>
        <div className="space-y-2">
          <Label>Endereço</Label>
          <Input
            placeholder="Rua / Avenida"
            value={value.logradouro}
            onChange={(e) => onChange({ ...value, logradouro: e.target.value })}
            disabled={isLocked}
          />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label>Número</Label>
          <Input
            placeholder="Nº"
            value={value.numero}
            onChange={(e) => onChange({ ...value, numero: e.target.value })}
          />
        </div>
        <div className="space-y-2 col-span-2">
          <Label>Cidade</Label>
          <Input
            placeholder="Sua cidade"
            value={value.localidade}
            onChange={(e) => onChange({ ...value, localidade: e.target.value })}
            disabled={isLocked}
          />
        </div>
        <div className="space-y-2">
          <Label>Estado</Label>
          <Input
            placeholder="UF"
            value={value.uf}
            onChange={(e) => onChange({ ...value, uf: e.target.value })}
            disabled={isLocked}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Bairro</Label>
        <Input
          placeholder="Bairro"
          value={value.bairro}
          onChange={(e) => onChange({ ...value, bairro: e.target.value })}
          disabled={isLocked}
        />
      </div>
    </>
  );
}