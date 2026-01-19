"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { UploadCloud, X } from "lucide-react";

export default function FormularioDeServico() {
  const [step, setStep] = useState(1);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  };

  return (
    <div className="min-h-screen bg-[#f5f5f2] flex flex-col items-center py-12 px-4 font-sans">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          A Rudiá abre as portas para a sua empresa!
        </h1>
        <p className="text-sm text-gray-500 max-w-md mt-2">
          Fale-nos um pouco sobre a sua empresa para que possamos posicioná-la
          da melhor forma em nossa plataforma
        </p>
      </div>

      {/* Card Principal */}
      <div className="bg-white rounded-2xl shadow-sm w-full max-w-2xl p-8 md:p-12">
        {/* Progress Bar */}
        <div className="relative flex items-center justify-between mb-12 w-full">
          <div className="absolute h-0.5 w-full bg-gray-200 top-1/2 -translate-y-1/2 z-0" />
          <div
            className="absolute h-0.5 bg-orange-500 top-1/2 -translate-y-1/2 z-0 transition-all duration-300"
            style={{ width: step === 1 ? "0%" : "100%" }}
          />
          <div
            className={`w-4 h-4 rounded-full z-10 transition-colors duration-300 ${step >= 1 ? "bg-orange-500" : "bg-gray-300"}`}
          />
          <div
            className={`w-4 h-4 rounded-full z-10 transition-colors duration-300 ${step === 2 ? "bg-orange-500" : "bg-gray-300"}`}
          />
        </div>

        {step === 1 ? (
          <div className="space-y-6">
            <div className="text-center">
              <Label className="text-lg font-semibold block mb-4">
                Selecione a categoria do seu negócio
              </Label>
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Selecione a Categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gastronomia">Gastronomia</SelectItem>
                  <SelectItem value="lazer">Lazer</SelectItem>
                </SelectContent>
              </Select>
            </div>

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

            <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 transition-colors">
              <UploadCloud className="w-10 h-10 mb-2" />
              <p>Envie-nos algumas fotos do seu negócio</p>
            </div>

            <Button
              onClick={() => setStep(2)}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold h-[44px] rounded-xl transition-all"
            >
              Continuar
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <Label className="text-lg font-semibold block">
                Faixa de Preço
              </Label>
              <p className="text-xs text-gray-500">
                Defina um preço mínimo e máximo para os serviços
              </p>
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="Preço mínimo (R$)" />
                <Input placeholder="Preço máximo (R$)" />
              </div>
            </div>

            <div className="text-center space-y-4">
              <Label className="text-lg font-semibold block">
                Horários e Dias da Semana
              </Label>
              <div className="grid grid-cols-2 gap-4">
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="00:00 h" />
                  </SelectTrigger>
                </Select>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="00:00 h" />
                  </SelectTrigger>
                </Select>
              </div>
              <div className="flex justify-between gap-1">
                {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"].map(
                  (day) => (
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
                  ),
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-lg font-semibold block text-center">
                Descrição
              </Label>
              <div className="px-2">
                <Textarea
                  placeholder="Forneça uma descrição do seu negócio"
                  className="min-h-[100px] resize-none"
                />
              </div>
            </div>

            <div className="space-y-4 text-center">
              <Label className="text-lg font-semibold block">Tags</Label>
              <Input placeholder="Selecione Tags que representem seu negócio" />
              {/* Tags selecionadas */}
              {/*
              <div className="flex flex-wrap gap-2 justify-center">
                {["Praia", "Lazer", "Gastronomia", "Família", "Natureza"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="bg-zinc-800 text-white px-3 py-1 rounded-xl flex items-center gap-2 text-xs"
                    >
                      {tag}{" "}
                      <X className="w-3 h-3 cursor-pointer hover:text-red-400 transition-colors" />
                    </span>
                  ),
                )}
              </div>
              */}
            </div>

            {/* Container de Botões da Etapa 2 */}
            <div className="flex gap-4 w-full">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1 border-gray-300 text-gray-700 font-bold h-11 rounded-xl hover:bg-gray-100 transition-all"
              >
                Voltar
              </Button>
              <Button
                className="flex-2 bg-orange-500 hover:bg-orange-600 text-white font-bold h-11 rounded-xl transition-all"
                onClick={() => alert("Formulário Enviado!")}
              >
                Enviar
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
