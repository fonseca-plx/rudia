"use client";

import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function PropostaSucessoModal({ visible, onClose }: Props) {
  useEffect(() => {
    if (!visible) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 bg-white rounded-lg shadow-lg max-w-md w-full p-6 mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold text-gray-900 text-center">
          Proposta enviada com sucesso!
        </h2>
        <p className="text-sm text-gray-600 text-center mt-2">
          Sua proposta foi recebida. Em breve você receberá atualizações pelo
          seu painel.
        </p>

        <div className="mt-6 flex justify-center">
          <Button onClick={onClose} className="bg-green-600 hover:bg-green-700">
            Fechar
          </Button>
        </div>
      </div>
    </div>
  );
}
