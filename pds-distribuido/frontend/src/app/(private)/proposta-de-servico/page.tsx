"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import CategoriaNegocioForm from "@/components/formularios/propostaDeServico/CategoriaNegocioForm";
import EnderecoEmpresaForm from "@/components/formularios/propostaDeServico/EnderecoEmpresaForm";
import UploadFotosNegocio from "@/components/formularios/propostaDeServico/UploadFotosNegocio";
import FaixaPrecoForm from "@/components/formularios/propostaDeServico/FaixaPrecoForm";
import HorariosDiasSemanaForm from "@/components/formularios/propostaDeServico/HorariosDiasSemanaForm";
import DescricaoForm from "@/components/formularios/propostaDeServico/DescricaoForm";
import TagsForm from "@/components/formularios/propostaDeServico/TagsForm";

export default function FormularioDeServico() {
  const [step, setStep] = useState(1);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  };

  return (
    <div className="min-h-screen bg-[#f5f5f2] flex flex-col items-center py-25 px-4 font-sans">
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
        <div className="relative flex items-center justify-between mb-8 w-full">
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
            <CategoriaNegocioForm />
            <EnderecoEmpresaForm />
            <UploadFotosNegocio />
            <Button
              onClick={() => setStep(2)}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold h-11 rounded-xl transition-all"
            >
              Continuar
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <FaixaPrecoForm />
            <HorariosDiasSemanaForm
              selectedDays={selectedDays}
              toggleDay={toggleDay}
            />
            <DescricaoForm />
            <TagsForm />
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
