"use client";

import AreaServico from "@/components/roteiro/AreaServico/AreaServico";
import BarraPesquisaServicos from "@/components/roteiro/BarraPesquisaServicos/BarraPesquisaServicos";
import BarraProgresso from "@/components/roteiro/BarraProgresso/BarraProgresso";
import FiltroGeral from "@/components/roteiro/FiltroGeral/FiltroGeral";
import FiltroServico from "@/components/roteiro/FiltroServico/FiltroServico";
import ModalFormFinal from "@/components/roteiro/FormFinal/ModalFormFinal";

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
