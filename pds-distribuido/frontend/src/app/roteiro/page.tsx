'use client'

import RoteiroEtapa1 from "@/components/Roteiro/Etapa1/Etapa1";
import BarraProgresso from "@/components/Roteiro/BarraProgresso/BarraProgresso";
import { useRoteiro } from "./context/RoteiroContext";
import { SubEtapaType } from "./context/types";
import { BusFront, Bed, Drama, ForkKnife } from "lucide-react"
import { useEffect } from "react";

export const subEtapas: SubEtapaType[] = [
  { nome: "Hospedagem", icone: <Bed className="w-4 h-4" />, cor: "#D7D5F0" },
  { nome: "Lazer", icone: <Drama className="w-4 h-4" />, cor: "#FFF5CC" },
  { nome: "Alimentação", icone: <ForkKnife className="w-4 h-4" />, cor: "#FBD7B6" },
  { nome: "Transporte", icone: <BusFront className="w-4 h-4" />, cor: "#D8F3DF" },
];

export default function PaginaRoteiroPersonalizado() {
    const { state, setAtributo, setEtapaAtual, resetProgressoRoteiro } = useRoteiro();

    useEffect(() => {
      resetProgressoRoteiro();
    }, []);

    return (
      <>
        <RoteiroEtapa1 
          etapa1={state.roteiro.etapa1} 
          setAtributo={setAtributo} 
          proximaEtapa={setEtapaAtual}
        />
        
        {/* ETAPA 2 */}
        <BarraProgresso
          state={state} 
          subEtapas={subEtapas}
        />
      </>
    )
}