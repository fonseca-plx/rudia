'use client'

import BarraPesquisaServicos from '@/components/BarraPesquisaServicos/BarraPesquisaServicos'
import AreaServicos from "@/components/AreaServicos/AreaServicos";
import { Servico } from "@/components/utils/interfaces";
import { servicosMocados } from "@/components/utils/servicos";
import { useState } from "react";

export default function Roteiro() {
  const [servicos, setServicos] = useState<Servico[]>(servicosMocados);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-2xl font-semibold mb-4"></h1>
      <BarraPesquisaServicos />
      <AreaServicos servicos={servicos} setServicos={setServicos}/>
    </main>
  );
}