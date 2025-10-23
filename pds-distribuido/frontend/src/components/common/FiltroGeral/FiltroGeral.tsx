"use client";
import React from "react";
import { CircleDollarSign } from 'lucide-react';
import { Star } from 'lucide-react';
import { Tags } from 'lucide-react';


const FiltroGeral = () => {
  return (
    <div className="flex items-center justify-center p-1 md:p-4">
      <div className="flex flex-wrap gap-1 md:flex-nowrap md:gap-1 items-center justify-center font-mono text-xs border-solid border-2 border-orange-200 p-1 rounded-lg shadow-lg size-fit max-w-4xl">
        
        <div className="flex items-center justify-center gap-2 bg-none hover:bg-orange-100 hover:text-white rounded-lg p-2 w-[calc(50%-0.25rem)] md:flex-1 transition-all duration-300 cursor-pointer">
          <CircleDollarSign className="w-4 h-4" />
          <span className="text-xs">Por média</span>
        </div>

        <div className="flex items-center justify-center gap-2 bg-none hover:bg-orange-100 hover:text-white rounded-lg p-2 w-[calc(50%-0.25rem)] md:flex-1 transition-all duration-300 cursor-pointer">
          <Star className="w-4 h-4" />
          <span className="text-xs">Avaliações</span>
        </div>

        <div className="flex items-center justify-center gap-2 bg-none hover:bg-orange-100 hover:text-white rounded-lg p-2 w-[calc(50%-0.25rem)] md:flex-1 transition-all duration-300 cursor-pointer">
          <Tags className="w-4 h-4" />
          <span className="text-xs">Marcadores</span>
        </div>

      </div>
    </div>
    );
}; 
export default FiltroGeral;