"use client";

import { Button } from "@/components/ui/button";
import { SubEtapaRoteiro } from "./SubEtapaRoteiro";

import React, { useEffect, useState } from "react";
import { CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";

import { useRoteiro } from "@/app/roteiro/context/RoteiroContext";
import { ProgressoRoteiro, SubEtapaType } from "@/app/roteiro/context/types";

interface BarraProgressoProps {
  state: ProgressoRoteiro;
  subEtapas: SubEtapaType[];
}

export default function BarraProgresso({ state, subEtapas }: BarraProgressoProps) {
  const { setSubEtapaAtual, setEtapaAtual } = useRoteiro();
  const { etapaAtual } = state.progresso;

  const [indiceAtual, setIndiceAtual] = useState<number>(0);

  const bloqueado = etapaAtual !== 2;

  const subEtapaAtual = subEtapas[indiceAtual];
  const ultimaSubEtapa = indiceAtual === subEtapas.length - 1;
  
  useEffect(() => {
    if (!bloqueado) setSubEtapaAtual(subEtapaAtual.nome);
  }, [indiceAtual, bloqueado]);

  const avancar = () => {
    if (bloqueado) return;

    if (ultimaSubEtapa) {
      // setEtapaAtual(3);
      // setSubEtapaAtual(null);
      console.log("ETAPA 3");
      return;
    }
    setIndiceAtual((next) => Math.min(next + 1, subEtapas.length - 1));
  };

  const voltar = () => {
    if (bloqueado) return;
    setIndiceAtual((prev) => Math.max(prev - 1, 0));
  }

  const btnClasse = "flex items-center h-10 px-4 py-2 text-sm gap-2 hover:bg-gray-100 text-gray-600 rounded-none cursor-pointer disabled:opacity-50";

  return (
    <div className={`flex items-center justify-center gap-4 transition-opacity 
      ${ bloqueado ? "opacity-50 pointer-events-none" : "opacity-100"}`}
    >
      <div className="bg-gray-200 flex items-center justify-center rounded-4xl overflow-hidden h-10 shadow-sm">
        <Button
          variant="ghost"
          size="sm"
          onClick={voltar}
          disabled={bloqueado || indiceAtual <= 0}
          className={btnClasse}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Voltar</span>
        </Button>

        <div className="flex">
          {subEtapas.map((subEtapa, indice) => {
            const estado = indice < indiceAtual ? "Concluida" : indice === indiceAtual ? "Atual" : "A Concluir";
            return <SubEtapaRoteiro key={indice} subEtapa={subEtapa} estado={estado} />;
          })}
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={avancar}
          disabled={bloqueado}
          className={btnClasse}
        >
          { ultimaSubEtapa ? (
              <>
                Finalizar <CheckCircle className="w-4 h-4 text-green-600" />
              </>
            ) : (
              <>
                Avançar <ChevronRight className="w-4 h-4" />
              </>
            )
          }
        </Button>
      </div>
    </div>
  );
}
