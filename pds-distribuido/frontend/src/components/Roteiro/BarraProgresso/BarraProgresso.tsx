"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Categoria } from "@/components/utils/interfaces";
import { useEtapas } from "./useEtapas";
import { Etapa } from "./Etapa";

interface BarraProgressoProps {
  categorias: Categoria[];
  categoriaSelecionada: Categoria;
  setCategoriaSelecionada: React.Dispatch<React.SetStateAction<Categoria>>;
}

export default function BarraProgresso({
  categorias,
  categoriaSelecionada,
  setCategoriaSelecionada,
}: BarraProgressoProps) {
  const { indiceAtual, avancar, voltar } = useEtapas(categorias, categoriaSelecionada);

  return (
    <div className="flex items-center justify-center gap-4">
      <div className="bg-gray-200 flex items-center justify-center rounded-4xl overflow-hidden h-10 shadow-sm">
        {/* Voltar */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCategoriaSelecionada(voltar())}
          disabled={indiceAtual === 0}
          className="flex items-center h-10 px-4 py-2 text-sm gap-2 hover:bg-gray-100 text-gray-600 rounded-none cursor-pointer disabled:opacity-50"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Voltar</span>
        </Button>

        {/* Etapas */}
        <div className="flex">
          {categorias.map((categoria, i) => {
            let estado: "anterior" | "atual" | "proxima" =
              i < indiceAtual ? "anterior" : i === indiceAtual ? "atual" : "proxima";
            return <Etapa key={categoria.id} categoria={categoria} estado={estado} />;
          })}
        </div>

        {/* Avançar */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCategoriaSelecionada(avancar())}
          disabled={indiceAtual === categorias.length - 1}
          className="flex items-center h-10 px-4 py-2 text-sm gap-2 hover:bg-gray-100 text-gray-600 rounded-none cursor-pointer disabled:opacity-50"
        >
          <span>Avançar</span>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
