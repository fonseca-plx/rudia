"use client";

import React from "react";
import { Check } from "lucide-react";

// Importações dos componentes Shadcn (baseados no seu page.tsx anterior)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function PartnerRegistration() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulário enviado");
  };

  const steps = [
    "Preencha seus dados pessoais",
    "Preencha os dados da sua empresa",
    "Acompanhe o status da sua proposta por e-mail",
    "Após análise, sua conta de parceiro será criada",
  ];

  return (
    // min-h-screen ajustado para considerar que o Header está no layout
    <div className="min-h-[calc(100vh-80px)] bg-[#F8F9FA] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* LADO ESQUERDO: Textos e Passos */}
        <div className="space-y-8 animate-in slide-in-from-left-4 duration-700">
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Torne-se um Parceiro Rudiá e divulgue seu negócio conosco!
            </h1>
            <p className="text-gray-500 text-base md:text-lg">
              Preencha o formulário a seguir com seus dados pessoais e com as
              informações sobre o seu negócio.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <h2 className="text-lg font-bold text-gray-900">
              Etapas para se tornar um Parceiro Rudiá:
            </h2>
            <ul className="space-y-3">
              {steps.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1">
                    <Check className="w-5 h-5 text-gray-900 font-bold" strokeWidth={3} />
                  </div>
                  <span className="text-gray-600 text-sm md:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* LADO DIREITO: Card do Formulário */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-10 w-full max-w-md mx-auto lg:mr-0 animate-in slide-in-from-right-4 duration-700">
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold text-gray-900">Dados Pessoais</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Nome */}
            <div className="space-y-1">
              <Label htmlFor="nome" className="text-sm font-bold ml-1">
                Nome
              </Label>
              <Input
                id="nome"
                placeholder="Digite seu nome completo"
                className="h-12 rounded-xl bg-gray-50/50"
              />
            </div>

            {/* Email */}
            <div className="space-y-1">
              <Label htmlFor="email" className="text-sm font-bold ml-1">
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Digite seu endereço de e-mail"
                className="h-12 rounded-xl bg-gray-50/50"
              />
            </div>

            {/* Telefone */}
            <div className="space-y-1">
              <Label htmlFor="telefone" className="text-sm font-bold ml-1">
                Telefone
              </Label>
              <Input
                id="telefone"
                placeholder="Digite seu telefone"
                className="h-12 rounded-xl bg-gray-50/50"
              />
            </div>

            {/* Grid Estado e Cidade */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label className="text-sm font-bold ml-1">Estado</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl bg-gray-50/50 w-full">
                    <SelectValue placeholder="UF" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sp">SP</SelectItem>
                    <SelectItem value="rj">RJ</SelectItem>
                    <SelectItem value="rn">RN</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-1">
                <Label className="text-sm font-bold ml-1">Cidade</Label>
                <Select>
                  <SelectTrigger className="h-12 rounded-xl bg-gray-50/50 w-full">
                    <SelectValue placeholder="Cidade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="natal">Natal</SelectItem>
                    <SelectItem value="pipa">Pipa</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Botão de Ação */}
            <div className="pt-4">
              <Button
                type="submit"
                className="w-full h-12 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-base transition-all shadow-md hover:shadow-lg"
              >
                Continuar
              </Button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}