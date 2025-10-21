import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, BusFront, Bed, Drama, ForkKnife } from "lucide-react";
import { Categoria } from "@/components/utils/interfaces";

{/* Array de objs do tipo Categoria */}
const CATEGORIAS: Categoria[] = [
  { id: 1, nome: "Hospedagem", icon: <Bed className="w-4 h-4" /> },
  { id: 2, nome: "Lazer", icon: <Drama className="w-4 h-4" /> },
  { id: 3, nome: "Alimentação", icon: <ForkKnife className="w-4 h-4" /> },
  { id: 4, nome: "Transporte", icon: <BusFront className="w-4 h-4" /> },
];

export default function BarraProgresso() {
  return (
    <div className="w-full max-w-2/3 mx-auto flex items-center justify-center gap-4 my-3">
      <div className="bg-gray-300 flex justify-center w-auto py-1 rounded-4xl gap-3">
        {/* Voltar */}
        <Button
            variant="ghost"
            size="sm"
            className="rounded-md px-4 py-2 text-sm flex items-center gap-2 hover:bg-gray-100 text-gray-600"
        >
            <ChevronLeft className="w-4 h-4" />
            <span>Voltar</span>
        </Button>

        {/* Passos */}
        <div className="flex gap-2">
          {CATEGORIAS.map((categoria) => {
              return (
                  <Button
                      key={categoria.id}
                      variant="ghost"
                      size="sm"
                      className="rounded-md px-4 py-2 text-sm flex items-center gap-2 hover:bg-gray-100 text-gray-600"
                      >
                      <div className="flex items-center justify-center w-5 h-5">{categoria.icon}</div>
                      <span className="hidden md:inline">{categoria.nome}</span>
                  </Button>
              );
          })}
        </div>

        {/* Avançar */}
        <Button
            variant="ghost"
            size="sm"
            className="rounded-md px-4 py-2 text-sm flex items-center gap-2 hover:bg-gray-100 text-gray-600"
            aria-label="Avançar"
        >
            <span>Avançar</span>
            <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}