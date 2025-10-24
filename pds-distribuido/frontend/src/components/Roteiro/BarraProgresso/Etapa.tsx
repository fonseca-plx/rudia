
import React from "react";
import { Categoria } from "@/components/utils/interfaces";

interface EtapaProps {
  categoria: Categoria;
  estado: "anterior" | "atual" | "proxima";
}

export function Etapa({ categoria, estado }: EtapaProps) {
  const base = "flex items-center h-10 px-4 py-2 text-sm gap-3 transition-all duration-200 rounded-none select-none";
  let estilo: React.CSSProperties = {};
  let classes = base;

  if (estado === "anterior") {
    estilo = { backgroundColor: categoria.cor };
    classes += " opacity-80 "
  } else if (estado === "atual") {
    estilo = { backgroundColor: categoria.cor };
  } else {
    classes += " text-gray-400 ";
  }

  return (
    <div style={estilo} className={classes}>
      {categoria.icon}
      <span className="hidden md:inline">{categoria.nome}</span>
    </div>
  );
}
