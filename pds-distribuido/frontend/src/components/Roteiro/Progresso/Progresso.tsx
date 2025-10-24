import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, BusFront, Bed, Drama, ForkKnife } from "lucide-react";
import { Categoria } from "@/components/utils/interfaces";

{/* Array de objs do tipo Categoria */}
const CATEGORIAS: Categoria[] = [
  { id: 1, nome: "Hospedagem", icon: <Bed className="w-4 h-4" />, cor: "#D7D5F0"},
  { id: 2, nome: "Lazer", icon: <Drama className="w-4 h-4" />, cor: "#FFF5CC" },
  { id: 3, nome: "Alimentação", icon: <ForkKnife className="w-4 h-4" />, cor: "#FBD7B6" },
  { id: 4, nome: "Transporte", icon: <BusFront className="w-4 h-4" />, cor: "#D8F3DF" },
];

export default function BarraProgresso() {
  

  return (
    <div className="flex items-center justify-center gap-4 my-8">
      <div className="bg-gray-200 flex items-center justify-center rounded-4xl gap-4 overflow-hidden h-10">
        {/* Voltar */}
        <Button
            variant="ghost"
            size="sm"
            className="flex items-center h-10 px-4 py-2 text-sm gap-2 hover:bg-gray-100 text-gray-600 rounded-none cursor-pointer"
        >
            <ChevronLeft className="w-4 h-4" />
            <span>Voltar</span>
        </Button>

        {/* Passos */}
        <div className="flex">
          {CATEGORIAS.map((categoria) => {
              return (
                  <Button
                      key={categoria.id}
                      variant="ghost"
                      size="sm"
                      className={`flex items-center h-10 px-4 py-2 text-sm gap-2 hover:bg-[${categoria.cor}] text-gray-500 rounded-none cursor-pointer`}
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
            className="flex items-center h-10 px-4 py-2 text-sm gap-2 hover:bg-gray-100 text-gray-600 rounded-none cursor-pointer"
            aria-label="Avançar"
        >
            <span>Avançar</span>
            <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}