"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";

import CategoriaNegocioForm from "@/components/formularios/propostaDeServico/CategoriaNegocioForm";
import EnderecoEmpresaForm from "@/components/formularios/propostaDeServico/EnderecoEmpresaForm";
import UploadFotosNegocio from "@/components/formularios/propostaDeServico/UploadFotosNegocio";
import FaixaPrecoForm from "@/components/formularios/propostaDeServico/FaixaPrecoForm";
import HorariosDiasSemanaForm from "@/components/formularios/propostaDeServico/HorariosDiasSemanaForm";
import DescricaoForm from "@/components/formularios/propostaDeServico/DescricaoForm";
import TagsForm from "@/components/formularios/propostaDeServico/TagsForm";
import { criarPropostaServico } from "@/api/service/service-proposal.fetch";


export default function FormularioDeServico() {
  const [step, setStep] = useState(1);
  // Estado centralizado do formulário
  const [formData, setFormData] = useState({
    categoria: "",
    endereco: {
      cep: "",
      logradouro: "",
      numero: "",
      bairro: "",
      localidade: "",
      uf: "",
      cnpj: "",
      razaoSocial: "",
    },
    fotos: [] as string[],
    faixaPreco: { min: "", max: "" },
    horarios: { inicio: "", fim: "", dias: [] as string[] },
    descricao: "",
    tags: [] as string[],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Funções para atualizar campos específicos
  const setCategoria = (categoria: string) => setFormData((prev) => ({ ...prev, categoria }));
  const setEndereco = (endereco: any) => setFormData((prev) => ({ ...prev, endereco }));
  const setFotos = (fotos: any) => setFormData((prev) => ({ ...prev, fotos }));
  const setFaixaPreco = (faixaPreco: any) => setFormData((prev) => ({ ...prev, faixaPreco }));
  const setHorarios = (horarios: any) => setFormData((prev) => ({ ...prev, horarios }));
  const setDescricao = (descricao: string) => setFormData((prev) => ({ ...prev, descricao }));
  const setTags = (tags: string[]) => setFormData((prev) => ({ ...prev, tags }));

  // Dias da semana
  const toggleDay = (day: string) => {
    setFormData((prev) => {
      const dias = prev.horarios.dias.includes(day)
        ? prev.horarios.dias.filter((d) => d !== day)
        : [...prev.horarios.dias, day];
      return { ...prev, horarios: { ...prev.horarios, dias } };
    });
  };

  // Envio do formulário
  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      // Adapte o payload conforme sua API espera
      const res = await criarPropostaServico(formData);
      if (res.sucesso) {
        setSuccess(true);
      } else {
        setError("Erro ao enviar proposta. Tente novamente.");
      }
    } catch (e) {
      setError("Erro inesperado ao enviar proposta.");
    } finally {
      setLoading(false);
    }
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
            <CategoriaNegocioForm value={formData.categoria} onChange={setCategoria} />
            <EnderecoEmpresaForm value={formData.endereco} onChange={setEndereco} />
            <UploadFotosNegocio value={formData.fotos} onChange={setFotos} />
            <Button
              onClick={() => setStep(2)}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold h-11 rounded-xl transition-all"
            >
              Continuar
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <FaixaPrecoForm value={formData.faixaPreco} onChange={setFaixaPreco} />
            <HorariosDiasSemanaForm
              selectedDays={formData.horarios.dias}
              toggleDay={toggleDay}
              value={formData.horarios}
              onChange={setHorarios}
            />
            <DescricaoForm value={formData.descricao} onChange={setDescricao} />
            <TagsForm value={formData.tags} onChange={setTags} />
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
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? "Enviando..." : "Enviar"}
              </Button>
            </div>
            {error && <div className="text-red-500 text-center mt-2">{error}</div>}
            {success && <div className="text-green-600 text-center mt-2">Proposta enviada com sucesso!</div>}
          </div>
        )}
      </div>
    </div>
  );
}
