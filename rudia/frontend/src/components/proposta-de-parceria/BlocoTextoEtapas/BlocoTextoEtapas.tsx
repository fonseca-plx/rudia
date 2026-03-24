import React from 'react';
import { Check } from 'lucide-react';

interface BlocoTextoEtapasProps {
  titulo: string;
  descricao: string;
  etapas: string[];
  tituloEtapas: string;
}

export default function BlocoTextoEtapas({
  titulo,
  descricao,
  etapas,
  tituloEtapas,
}: BlocoTextoEtapasProps) {
  return (
    <div className="space-y-8 animate-in slide-in-from-left-4 duration-700">
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
          {titulo}
        </h1>
        <p className="text-gray-500 text-base md:text-lg">
          {descricao}
        </p>
      </div>

      <div className="space-y-4 pt-4">
        <h2 className="text-lg font-bold text-gray-900">
          {tituloEtapas}
        </h2>
        <ul className="space-y-3">
          {etapas.map((item, indice) => (
            <li key={indice} className="flex items-start gap-3">
              <div className="mt-1">
                <Check className="w-5 h-5 text-gray-900 font-bold" strokeWidth={3} />
              </div>
              <span className="text-gray-600 text-sm md:text-base">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
