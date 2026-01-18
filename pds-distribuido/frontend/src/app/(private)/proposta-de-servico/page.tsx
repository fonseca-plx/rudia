"use client";

import React, { useState } from "react";
import { UploadCloud, X, Check } from "lucide-react";

// Importações dos componentes Shadcn
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function BusinessRegistration() {
  const [step, setStep] = useState(1);

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => (prev > 1 ? prev - 1 : prev));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Dados enviados com sucesso!");
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center py-10 px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          A Rudiá abre as portas para a sua empresa!
        </h1>
        <p className="text-gray-500 text-sm max-w-md mx-auto">
          Fale-nos um pouco sobre a sua empresa para que possamos posicioná-la
          da melhor forma em nossa plataforma
        </p>
      </div>

      {/* Card Principal */}
      <div className="bg-white rounded-3xl shadow-sm w-full max-w-2xl p-6 md:p-10 border border-gray-100">
        {/* Stepper Laranja */}
        <div className="flex items-center justify-between mb-10 relative px-4">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-200 -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-0 h-[2px] bg-orange-500 transition-all duration-500 -translate-y-1/2 z-0"
            style={{ width: `${((step - 1) / 2) * 100}%` }}
          />
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`w-5 h-5 rounded-full z-10 transition-colors duration-300 border-4 border-white shadow-sm flex items-center justify-center ${
                s <= step ? "bg-orange-500" : "bg-gray-300"
              }`}
            >
              {s < step && <Check className="text-white w-3 h-3" />}
            </div>
          ))}
        </div>

        <form onSubmit={step === 3 ? handleSubmit : (e) => e.preventDefault()}>
          {/* ETAPA 1 */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-500">
              <div className="space-y-2 text-center">
                <Label className="text-sm font-bold">
                  Selecione a categoria do seu negócio
                </Label>
                <Select>
                  <SelectTrigger className="w-full h-10 rounded-xl bg-gray-50/50">
                    <SelectValue placeholder="Selecione a Categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gastronomia">Gastronomia</SelectItem>
                    <SelectItem value="hospedagem">Hospedagem</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* CNPJ e Razão Social lado a lado */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-xs font-bold">CNPJ</Label>
                  <Input
                    placeholder="Digite o CNPJ"
                    className="h-10 rounded-xl"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Razão Social</Label>
                  <Input
                    placeholder="Digite a Razão Social"
                    className="h-10 rounded-xl"
                  />
                </div>
              </div>

              {/* CPF e Endereço lado a lado */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-xs font-bold">CPF</Label>
                  <Input
                    placeholder="Digite o CPF"
                    className="h-10 rounded-xl"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-bold">Endereço</Label>
                  <Input
                    placeholder="Digite a Rua / Avenida"
                    className="h-10 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                <div className="col-span-1 space-y-1">
                  <Label className="text-xs font-bold">Nº</Label>
                  <Input placeholder="Nº" className="h-10 rounded-xl" />
                </div>
                <div className="col-span-2 md:col-span-4 space-y-1">
                  <Label className="text-xs font-bold block text-center">
                    Cidade
                  </Label>
                  <Input
                    placeholder="Digite a Cidade"
                    className="h-10 rounded-xl"
                  />
                </div>
                <div className="col-span-1 space-y-1">
                  <Label className="text-xs font-bold">UF</Label>
                  <Input placeholder="UF" className="h-10 rounded-xl" />
                </div>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-bold">Complemento</Label>
                <Input
                  placeholder="Digite o complemento"
                  className="h-10 rounded-xl"
                />
              </div>

              <div className="text-center pt-4 border-t space-y-2">
                <Label className="text-sm font-bold block text-center">
                  Capacidade
                </Label>
                <p className="text-[10px] text-gray-400">
                  Capacidade máxima de pessoas*
                </p>
                <Input
                  placeholder="Apenas números"
                  className="h-10 rounded-xl text-center"
                />
              </div>

              <Button
                onClick={nextStep}
                type="button"
                className="w-full h-10 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all"
              >
                Continuar
              </Button>
            </div>
          )}

          {/* ETAPA 2 */}
          {step === 2 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
              <div className="space-y-2 text-center">
                <Label className="text-sm font-bold block text-center">
                  Faixa de Preço
                </Label>
                <p className="text-xs text-gray-500 text-center">
                  Defina um preço mínimo e máximo para os serviços ofertados por
                  sua empresa
                </p>
              </div>
              <div className="flex gap-4 justify-center">
                <Input placeholder="Mínimo (R$)" className="h-10 rounded-xl" />
                <Input placeholder="Máximo (R$)" className="h-10 rounded-xl" />
              </div>

              <div className="space-y-3">
                <h3 className="font-bold text-center text-sm mb-4">
                  Horários e Dias da Semana
                </h3>
                {[
                  "Segunda-feira",
                  "Terça-feira",
                  "Quarta-feira",
                  "Quinta-feira",
                  "Sexta-feira",
                  "Sábado",
                  "Domingo",
                ].map((day) => (
                  <div key={day} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={day}
                        defaultChecked
                        className="w-4 h-4 data-[state=checked]:bg-orange-500"
                      />
                      <Label htmlFor={day} className="text-xs">
                        {day}
                      </Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400">De:</span>
                      <Input
                        placeholder="00:00 h"
                        className="w-16 h-8 text-[10px] text-center rounded-lg"
                      />
                      <span className="text-[10px] text-gray-400">Às:</span>
                      <Input
                        placeholder="00:00 h"
                        className="w-16 h-8 text-[10px] text-center rounded-lg"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={prevStep}
                  variant="ghost"
                  className="w-1/4 h-10 rounded-xl font-bold"
                >
                  Voltar
                </Button>
                <Button
                  onClick={nextStep}
                  type="button"
                  className="w-3/4 h-10 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all"
                >
                  Continuar
                </Button>
              </div>
            </div>
          )}

          {/* ETAPA 3 */}
          {step === 3 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
              <div className="space-y-2">
                <Label className="text-center block text-sm font-bold">
                  Descrição
                </Label>
                <Textarea
                  placeholder="Forneça uma descrição do seu negócio"
                  className="min-h-[120px] rounded-xl" // Mantido maior conforme solicitado
                />
              </div>

              <div className="space-y-3">
                <Label className="text-center block text-sm font-bold">
                  Tags
                </Label>
                <Input
                  placeholder="Selecione Tags"
                  className="h-10 rounded-xl"
                />
                <div className="flex flex-wrap gap-2 justify-center">
                  {["Praia", "Lazer", "Gastronomia"].map((tag) => (
                    <div
                      key={tag}
                      className="bg-zinc-800 text-white px-2 py-1 rounded-lg text-[10px] flex items-center gap-2"
                    >
                      {tag} <X size={12} className="cursor-pointer" />
                    </div>
                  ))}
                </div>
              </div>

              {/* UploadCloud mantido maior conforme solicitado */}
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center text-gray-400 hover:bg-orange-50/30 cursor-pointer transition-all group">
                <UploadCloud
                  size={32}
                  className="mb-2 group-hover:text-orange-500"
                />
                <p className="text-xs font-medium">
                  Envie-nos algumas fotos do seu negócio
                </p>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={prevStep}
                  variant="ghost"
                  className="w-1/4 h-10 rounded-xl font-bold text-xs"
                >
                  Voltar
                </Button>
                <Button
                  type="submit"
                  className="w-3/4 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold transition-all"
                >
                  Enviar
                </Button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
