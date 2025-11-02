'use client'

import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@radix-ui/react-label";
import { CornerDownLeft, Check, X, Eye } from "lucide-react";
import { SetAtributo } from "@/app/roteiro/context/types";
import { Etapa3, RoteiroPOST, Visibilidade } from "@/lib/utils/interfacesRequisicao";
import { salvarRoteiro } from "@/api/requisicaoRoteiro";
import { useRoteiro } from "@/app/roteiro/context/RoteiroContext";

interface ModalEtapa3Props {
  roteiro: RoteiroPOST
  etapa3: Etapa3;
  setAtributo: SetAtributo;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onClose?: () => void;
}

export default function ModalEtapa3({
  roteiro,
  etapa3,
  setAtributo,
  open,
  onOpenChange,
  onClose
}: ModalEtapa3Props) {

  const { setEtapaAtual, setSubEtapaAtual, resetProgressoRoteiro } = useRoteiro();
  
  const handleCancelar = () => {
    onClose?.();
    onOpenChange(false);
  };

  const handleSalvar = async () => {
    try {
      await salvarRoteiro(
        roteiro.etapa1,
        roteiro.etapa2,
        roteiro.etapa3 
      )
      resetProgressoRoteiro();
      setEtapaAtual(1);
      setSubEtapaAtual(null);
    } catch (error) {
      console.error("Erro ao salvar roteiro:", error);
    } finally {
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="relative flex flex-col bg-[#F2F2ED] items-center justify-center border border-solid border-[#120F3D] p-6 w-full max-w-3xl rounded-xl shadow">
        {/* Botão fechar */}
        <button
          type="button"
          aria-label="Fechar"
          className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
          onClick={handleCancelar}
        >
          <X className="h-5 w-5 text-gray-700 dark:text-gray-200" />
        </button>

        <DialogHeader className="text-center">
          <DialogTitle className="text-3xl font-bold mb-4">Salve o seu roteiro!</DialogTitle>
        </DialogHeader>

        <div className="flex gap-4 w-full">
          {/* Preview */}
          <div className="shrink-0 drop-shadow-md flex flex-col rounded-lg bg-white w-60 h-80">
            <img
              className="rounded-t-lg h-48 w-full object-cover"
              src="/imagens/hospedagem.png"
              alt="imagem do roteiro"
            />
            <div className="flex flex-col p-5 gap-1 text-start">
              <h3 className="font-medium text-2xl">{etapa3.nome || "Título do roteiro"}</h3>
              <p className="font-regular text-base">{etapa3.descricao || "Descrição do roteiro"}</p>
            </div>
          </div>

          {/* Formulário */}
          <form id="form-etapa3" className="flex-1 min-h-0 flex flex-col gap-4 h-80" onSubmit={(e) => { e.preventDefault(); handleSalvar(); }}>
            <Input
              id="titulo"
              type="text"
              placeholder="Título"
              value={etapa3.nome}
              onChange={(e) => setAtributo("etapa3", "nome", e.target.value)}
              className="font-bold text-xl bg-white border-solid border-[#120F3D]"
            />

            <Textarea
              id="descricao"
              placeholder="Descrição"
              value={etapa3.descricao}
              onChange={(e) => setAtributo("etapa3", "descricao", e.target.value)}
              className="flex-1 w-full border-solid border-[#120F3D] bg-white min-h-0 resize-none rounded-md border px-3 py-2 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50"
            />

            <div className="flex items-center gap-2">
              <Switch
                id="visibilidade"
                checked={etapa3.visibilidade === Visibilidade.PUBLICO}
                onCheckedChange={(checked) =>
                  setAtributo("etapa3", "visibilidade", checked ? Visibilidade.PUBLICO : Visibilidade.PRIVADO)
                }
              />
              <Label htmlFor="visibilidade" className="flex items-center gap-1">
                <Eye /> Visibilidade
              </Label>
            </div>
          </form>
        </div>

        {/* Botões */}
        <div className="flex gap-4 mt-4 w-full justify-end">
          <DialogClose asChild>
            <Button
              className="font-bold text-violet-600 text-sm bg-violet-100 border-solid border border-violet-600"
              type="button"
              onClick={handleCancelar}
            >
              <CornerDownLeft /> Voltar
            </Button>
          </DialogClose>

          <DialogClose asChild>
            <Button
              className="font-bold text-red-600 text-sm bg-red-100 border-solid border border-red-600"
              type="button"
              onClick={handleCancelar}
            >
              <X /> Cancelar
            </Button>
          </DialogClose>

          <Button
            className="font-bold text-green-600 text-sm bg-green-100 border-solid border border-green-600"
            form="form-etapa3"
            onClick={handleSalvar}
          >
            <Check /> Salvar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
