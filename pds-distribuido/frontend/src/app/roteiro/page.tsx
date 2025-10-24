'use client'

import AreaServicos from "@/components/Roteiro/AreaServicos/AreaServicos";
import { Servico } from "@/components/utils/interfaces";
import { servicosMocados } from "@/components/utils/servicos";
import { useState } from "react";
import BarraProgresso from "@/components/Roteiro/Progresso/Progresso";

export default function Roteiro() {
  const [servicos, setServicos] = useState<Servico[]>(servicosMocados);

  return (
    <main className="flex flex-col items-center justify-center p-6">
      <BarraProgresso />
      <AreaServicos servicos={servicos} setServicos={setServicos}/>
    </main>
  );
}