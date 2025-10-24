"use client";
import React from "react";
import { CircleDollarSign } from 'lucide-react';
import { Star } from 'lucide-react';
import { Tags } from 'lucide-react';
import { Categoria } from "@/components/utils/interfaces";

interface FiltroServicoProps {
  categoriaSelecionada: Categoria;
}

const FiltroServico = ({ categoriaSelecionada }: FiltroServicoProps) => {
  const filtros = [
    { id: 1, nome: "Etiquetas", icone: <Tags className="w-4 h-4" /> },
    { id: 2, nome: "Avaliação", icone: <Star className="w-4 h-4" /> },
    { id: 3, nome: "Preço Máx.", icone: <CircleDollarSign className="w-4 h-4" />}
  ]

  return (
    <div className="flex items-center justify-center p-1 md:p-4">
      <div className="flex flex-wrap md:flex-nowrap items-center justify-center font-mono text-xs p-1 size-fit max-w-4xl gap-2">
        { filtros.map(filtro => {
          return <div 
            key={filtro.id} 
            className="flex items-center justify-center gap-2 bg-none rounded-md p-2 w-28 md:flex-1 transition-all duration-300 cursor-pointer"
            style={ {backgroundColor: categoriaSelecionada.cor} }
          >
            {filtro.icone}
            <span className="text-xs">{filtro.nome}</span>
          </div>
        })
        }
      </div>
    </div>
    );
};

export default FiltroServico;