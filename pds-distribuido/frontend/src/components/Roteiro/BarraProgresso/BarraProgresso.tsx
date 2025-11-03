"use client";

import { Button } from "@/components/ui/button";
import { SubEtapaRoteiro } from "./SubEtapaRoteiro";
import React, { useEffect, useState } from "react";
import { CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { useRoteiro } from "@/app/roteiro/context/RoteiroContext";
import { ProgressoRoteiro, SetEtapaAtual, SubEtapaType } from "@/app/roteiro/context/types";

interface BarraProgressoProps {
  state: ProgressoRoteiro;
  proximaEtapa: SetEtapaAtual;
  subEtapas: SubEtapaType[];
}

export default function BarraProgresso({ state, proximaEtapa, subEtapas }: BarraProgressoProps) {
  const { setSubEtapaAtual } = useRoteiro();
  const { etapaAtual } = state.progresso;

  const [indiceAtual, setIndiceAtual] = useState<number | null>(null);

  // A barra só desbloqueia quando estamos na etapa 2
  const bloqueado = etapaAtual !== 2;
  const ultimaSubEtapa = indiceAtual !== null && indiceAtual === subEtapas.length - 1;

  useEffect(() => {
    if (etapaAtual !== 2) {
      setIndiceAtual(null);
      setSubEtapaAtual(null);
      return;
    }

    if (state.progresso.subEtapaAtual) {
      const indiceCache = subEtapas.findIndex(
        s => s.nome === state.progresso.subEtapaAtual
      );
      if (indiceCache !== -1) {
        setIndiceAtual(indiceCache);
        return;
      }
    }

    setIndiceAtual(0);
    setSubEtapaAtual(subEtapas[0].nome);
  }, [etapaAtual, state.progresso.subEtapaAtual]);

  useEffect(() => {
    if (!bloqueado && indiceAtual !== null) {
      const novaSubEtapa = subEtapas[indiceAtual].nome;
      if (state.progresso.subEtapaAtual !== novaSubEtapa) {
        setSubEtapaAtual(novaSubEtapa);
      }
    }
  }, [bloqueado, indiceAtual]);

  const avancar = () => {
    if (bloqueado) return;

    if (ultimaSubEtapa) {
      proximaEtapa(3);
      setSubEtapaAtual(null);
      return;
    }

    setIndiceAtual((next) => (next !== null ? Math.min(next + 1, subEtapas.length - 1) : 0));
  };

  const voltar = () => {
    if (bloqueado || indiceAtual === null) return;
    setIndiceAtual((prev) => (prev !== null ? Math.max(prev - 1, 0) : 0));
  };

  const btnClasse =
    "flex items-center h-10 px-4 py-2 text-sm gap-2 hover:bg-gray-100 text-gray-600 rounded-none cursor-pointer disabled:opacity-50";

  return (
    <div
      className={`flex items-center justify-center gap-4 transition-opacity ${
        bloqueado ? "opacity-50 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="bg-gray-200 flex items-center justify-center rounded-4xl overflow-hidden h-10 shadow-sm">
        <Button
          variant="ghost"
          size="sm"
          onClick={voltar}
          disabled={bloqueado || indiceAtual === null || indiceAtual <= 0}
          className={btnClasse}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Voltar</span>
        </Button>

        <div className="flex">
          {subEtapas.map((subEtapa, indice) => {
            let estado: "Concluida" | "Atual" | "A Concluir" = "A Concluir";

            if (indiceAtual !== null) {
              if (indice < indiceAtual) estado = "Concluida";
              else if (indice === indiceAtual) estado = "Atual";
            }

            return (
              <SubEtapaRoteiro key={indice} subEtapa={subEtapa} estado={estado} />
            );
          })}
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={avancar}
          disabled={bloqueado}
          className={btnClasse}
        >
          {ultimaSubEtapa ? (
            <>
              Finalizar <CheckCircle className="w-4 h-4 text-green-600" />
            </>
          ) : (
            <>
              Avançar <ChevronRight className="w-4 h-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
