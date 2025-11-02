
import { useState, useEffect } from "react";
import { useRoteiro } from "@/app/roteiro/context/RoteiroContext";

export function useEtapa3Modal() {
  const { state, setEtapaAtual, setSubEtapaAtual } = useRoteiro();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (state.progresso.etapaAtual === 3) {
      setOpen(true);
    }
  }, [state.progresso.etapaAtual]);

  const close = () => {
    setOpen(false);
    setEtapaAtual(2);
    setSubEtapaAtual("Transporte");
  };

  return { open, setOpen, close };
}
