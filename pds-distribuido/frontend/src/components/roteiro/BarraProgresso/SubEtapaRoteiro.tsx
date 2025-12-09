
import { SubEtapaType } from "@/app/roteiro/context/types";
import React from "react";

interface SubEtapaRoteiroProps {
  subEtapa: SubEtapaType;
  estado: "Concluida" | "Atual" | "A Concluir"
}

export function SubEtapaRoteiro({ subEtapa, estado }: SubEtapaRoteiroProps) {
  const base = "flex items-center h-10 px-4 py-2 text-sm gap-3 transition-all duration-200 rounded-none select-none";
  let estilo: React.CSSProperties = {};
  let classes = base;

  if (estado === "Concluida") {
    estilo = { backgroundColor: subEtapa.cor };
    classes += " opacity-75 "
  } else if (estado === "Atual") {
    estilo = { backgroundColor: subEtapa.cor };
  } else {
    classes += " text-gray-400 ";
  }

  return (
    <div style={estilo} className={classes}>
      {subEtapa.icone}
      <span className="hidden md:inline">{subEtapa.nome}</span>
    </div>
  );
}
