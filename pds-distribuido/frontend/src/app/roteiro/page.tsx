'use client'

import AreaServicos from "@/components/AreaServicos/AreaServicos";
import { Servico } from "@/components/utils/interfaces";
import { servicosMocados } from "@/components/utils/servicos";
import { useState } from "react";

export default function Roteiro() {
  const [servicos, setServicos] = useState<Servico[]>(servicosMocados);

  return (
    <main className="m-16 flex flex-col items-center">
      <AreaServicos servicos={servicos} setServicos={setServicos}/>
    </main>
  );
}