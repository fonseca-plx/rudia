"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { EtapaRoteiro } from "./EtapaRoteiro";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEtapas } from "./useEtapas";
import { Etapa } from "@/app/roteiro/page";

interface BarraProgressoProps {
  etapas: Etapa[];
  etapaAtual: Etapa | null;
  setEtapaAtual: React.Dispatch<React.SetStateAction<Etapa | null>>;
}

export default function BarraProgresso({ etapas, etapaAtual, setEtapaAtual }: BarraProgressoProps) {
  const { indiceAtual, voltar, avancar } = useEtapas(etapas, etapaAtual);
  
  const btnClasse = "flex items-center h-10 px-4 py-2 text-sm gap-2 hover:bg-gray-100 text-gray-600 rounded-none cursor-pointer disabled:opacity-50";

  return (
    <div className="flex items-center justify-center gap-4">
      <div className="bg-gray-200 flex items-center justify-center rounded-4xl overflow-hidden h-10 shadow-sm">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => voltar && setEtapaAtual(voltar())}
          disabled={indiceAtual <= 0}
          className={btnClasse}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Voltar</span>
        </Button>

        <div className="flex">
          {etapas.map((etapaRoteiro, indice) => {
            const estado = indice < indiceAtual ? "Concluida" : indice === indiceAtual ? "Atual" : "A Concluir";
            return <EtapaRoteiro key={etapaRoteiro.id} etapa={{ ...etapaRoteiro, estado }} />;
          })}
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => avancar && setEtapaAtual(avancar())}
          disabled={indiceAtual < 0 || indiceAtual >= etapas.length - 1}
          className={btnClasse}
        >
          <span>Avançar</span>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
