import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, BusFront, Home, Drama, ForkKnife } from "lucide-react";

type Categoria = {
  id: string;
  label: string;
  icon?: React.ReactNode;
};

{/* Array de objs do tipo Categoria */}
const CATEGORIAS: Categoria[] = [
  { id: "transporte", label: "Transporte", icon: <BusFront className="w-4 h-4" /> },
  { id: "hospedagem", label: "Hospedagem", icon: <Home className="w-4 h-4" /> },
  { id: "lazer", label: "Lazer", icon: <Drama className="w-4 h-4" /> },
  { id: "alimentacao", label: "Alimentação", icon: <ForkKnife className="w-4 h-4" /> },
];

export default function BarraProgresso() {
  return (
    <div className="w-full max-w-2/3 mx-auto flex items-center justify-between gap-4 py-6">
      <div className="bg-gray-300 flex justify-center w-full rounded-4xl">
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
        {CATEGORIAS.map((categoria) => {
            return (
                <Button
                    key={categoria.id}
                    variant="ghost"
                    size="sm"
                    className="rounded-md px-4 py-2 text-sm flex items-center gap-2 hover:bg-gray-100 text-gray-600"
                    >
                    <div className="flex items-center justify-center w-5 h-5">{categoria.icon}</div>
                    <span className="hidden sm:inline">{categoria.label}</span>
                </Button>
            );
        })}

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