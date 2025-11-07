"use client";

import AreaServico from "@/components/Roteiro/AreaServico/AreaServico";
import BarraPesquisaServicos from "@/components/Roteiro/BarraPesquisaServicos/BarraPesquisaServicos";
import BarraProgresso from "@/components/Roteiro/BarraProgresso/BarraProgresso";
import FiltroGeral from "@/components/Roteiro/FiltroGeral/FiltroGeral";
import FiltroServico from "@/components/Roteiro/FiltroServico/FiltroServico";
import ModalFormFinal from "@/components/Roteiro/FormFinal/ModalFormFinal";

export default function PaginaRoteiroPersonalizado() {
  return (
    <>
      {/* ETAPA 1 */}
      <FiltroGeral />

      {/* ETAPA 2 */}
      <BarraProgresso />

      <div className="max-w-max flex flex-col gap-3 md:gap-1 md:flex-row items-center justify-center">
        <BarraPesquisaServicos />
        <FiltroServico />
      </div>

      <div className="flex items-center justify-center gap-5">
        <AreaServico />
      </div>

      {/* ETAPA 3 */}
      <ModalFormFinal/>
    </>
  );
}
