import React from "react";
import Image from "next/image";
import { UploadCloud, X } from "lucide-react";

interface UploadFotosNegocioProps {
  value: string; // base64 data URL
  onChange: (imagemCapaBase64: string) => void;
}

export default function UploadFotosNegocio({
  value,
  onChange,
}: UploadFotosNegocioProps) {
  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    // Se o usuário selecionar várias imagens, usar apenas a última (sobrescreve a primeira)
    const arquivo = files[files.length - 1];

    const base64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("Erro ao ler a imagem"));

      reader.readAsDataURL(arquivo);
    });

    onChange(base64);
  };

  const removerImagem = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("");
  };

  return (
    <label className="relative border-2 border-dashed border-gray-200 rounded-lg p-4 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 transition-colors">
      <input
        type="file"
        accept="image/*"
        onChange={handleUpload}
        multiple
        className="hidden"
      />

      {!value && (
        <div className="flex flex-col items-center py-8 px-4">
          <UploadCloud className="w-10 h-10 mb-2" />
          <p className="text-sm">Envie a imagem de capa do seu negocio</p>
          <div className="mt-2 text-xs text-gray-500">
            Clique para selecionar
          </div>
        </div>
      )}

      {value && (
        <div className="w-full flex items-center gap-3">
          <Image
            src={value}
            alt="Imagem selecionada"
            width={112}
            height={80}
            className="w-28 h-20 object-cover rounded-md border"
          />
          <div className="flex-1 text-left">
            <p className="text-sm text-gray-800">Imagem selecionada</p>
            <p className="text-xs text-gray-500">Clique para substituir</p>
          </div>
          <button
            type="button"
            onClick={removerImagem}
            className="p-2 rounded-full hover:bg-gray-100"
            aria-label="Remover imagem"
            onKeyDown={(e) => e.stopPropagation()}
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      )}
    </label>
  );
}
