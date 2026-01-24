import React from "react";
import { UploadCloud } from "lucide-react";


interface UploadFotosNegocioProps {
  value: string[];
  onChange: (fotos: string[]) => void;
}

export default function UploadFotosNegocio({ value, onChange }: UploadFotosNegocioProps) {
  // Mock simples: adiciona uma string ao array ao clicar
  const handleUpload = () => {
    onChange([...value, `foto${value.length + 1}.jpg`]);
  };
  return (
    <div
      className="border-2 border-dashed border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 transition-colors"
      onClick={handleUpload}
    >
      <UploadCloud className="w-10 h-10 mb-2" />
      <p>Envie-nos algumas fotos do seu negócio</p>
      <div className="mt-2 text-xs text-gray-500">
        {value.length > 0 && value.map((f, i) => <span key={i}>{f} </span>)}
      </div>
    </div>
  );
}
