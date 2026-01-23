"use client";

import React from "react";
import BlocoTextoEtapas from "@/components/proposta-de-parceria/BlocoTextoEtapas/BlocoTextoEtapas";
import FormularioDadosPessoais from "@/components/proposta-de-parceria/FormularioDadosPessoais/FormularioDadosPessoais";

// Função que registra o parceiro
export default function RegistroParceiro() {
  const manipularEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulário enviado");
  };

  const etapas = [
    "Preencha seus dados pessoais",
    "Preencha os dados da sua empresa",
    "Acompanhe o status da sua proposta por e-mail",
    "Após análise, sua conta de parceiro será criada",
  ];

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#F8F9FA] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Bloco de texto - Esquerda */}
        <BlocoTextoEtapas
          titulo="Torne-se um Parceiro Rudiá e divulgue seu negócio conosco!"
          descricao="Preencha o formulário a seguir com seus dados pessoais e com as informações sobre o seu negócio."
          etapas={etapas}
          tituloEtapas="Etapas para se tornar um Parceiro Rudiá:"
        />

        {/* Bloco de formulário - Direita */}
        <FormularioDadosPessoais aoEnviar={manipularEnvio} />
      </div>
    </div>
  );
}