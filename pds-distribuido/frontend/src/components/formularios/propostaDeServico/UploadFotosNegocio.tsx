import React from "react";
import { UploadCloud } from "lucide-react";

export default function UploadFotosNegocio() {
  return (
    <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 transition-colors">
      <UploadCloud className="w-10 h-10 mb-2" />
      <p>Envie-nos algumas fotos do seu negócio</p>
    </div>
  );
}
