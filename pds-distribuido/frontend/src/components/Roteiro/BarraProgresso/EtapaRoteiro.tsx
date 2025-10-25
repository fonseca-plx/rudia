
import React from "react";
import { Etapa } from "@/app/roteiro/page";

interface EtapaRoteiroProps {
  etapa: Etapa;
}

export function EtapaRoteiro({ etapa }: EtapaRoteiroProps) {
  const base = "flex items-center h-10 px-4 py-2 text-sm gap-3 transition-all duration-200 rounded-none select-none";
  let estilo: React.CSSProperties = {};
  let classes = base;

  if (etapa.estado === "Concluida") {
    estilo = { backgroundColor: etapa.cor };
    classes += " opacity-75 "
  } else if (etapa.estado === "Atual") {
    estilo = { backgroundColor: etapa.cor };
  } else {
    classes += " text-gray-400 ";
  }

  return (
    <div style={estilo} className={classes}>
      {etapa.icon}
      <span className="hidden md:inline">{etapa.nome}</span>
    </div>
  );
}
