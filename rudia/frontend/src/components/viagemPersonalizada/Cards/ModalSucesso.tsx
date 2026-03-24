'use client';

import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Check, House, PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";

interface ModalSucessoProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onFinish: () => void;
}

export default function ModalSucesso({
  open,
  onOpenChange,
  onFinish,
}: ModalSucessoProps) {
  const router = useRouter();

  const irParaHome = () => {
    onFinish();
    router.push('/');
  };

  const criarNovoRoteiro = () => {
    onFinish();
    window.location.reload();
  };

  const verRoteiro = () => {
    onFinish();
    router.push('/'); // TROCA FUTURAMENTE
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0">
        <DialogTitle className="text-green-500 mb-3.5">
          Viagem salva com sucesso!
        </DialogTitle>

        <DialogDescription className="mb-7">
          Sua viagem foi criada com sucesso. O que você deseja fazer agora?
        </DialogDescription>

        <DialogFooter className="flex gap-2">
          <Button
            variant="outline"
            className="text-red-500 border-red-500"
            onClick={irParaHome}
          >
            <House /> Home
          </Button>

          <Button
            variant="outline"
            className="text-amber-500 border-amber-500"
            onClick={criarNovoRoteiro}
          >
            <PlusCircle /> Nova Viagem
          </Button>

          <Button
            variant="outline"
            className="text-green-500 border-green-500"
            onClick={verRoteiro}
          >
            <Check /> Ver Viagem
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}