"use client"

import React from 'react'
import { CornerDownLeft } from 'lucide-react';
import { Eye, Check, X } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '@radix-ui/react-label'
import { Switch } from '../ui/switch'
import { Textarea } from "@/components/ui/textarea"

type Etapa3Props = {
  onClose?: () => void
}

const Etapa3 = ({ onClose }: Etapa3Props) => {
  const [titulo, setTitulo] = React.useState('')
  const [descricao, setDescricao] = React.useState('')

  return (
  <div className="relative flex flex-col bg-[#F2F2ED] items-center justify-center border border-solid border-[#120F3D] p-6 w-full max-w-3xl rounded-xl shadow">
          {/* botão de fechar no canto superior direito */}
          <button
            type="button"
            aria-label="Fechar"
            className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => onClose?.()}
          >
            <X className="h-5 w-5 text-gray-700 dark:text-gray-200" />
          </button>

          <h2 className="text-3xl font-bold mb-4">Salve o seu roteiro!</h2>
      

      <div className="flex gap-4 w-full">
        <div className="shrink-0 drop-shadow-md flex flex-col rounded-lg bg-white w-60 h-80">
          <img className="rounded-t-lg h-48 w-full object-cover" src="/imagens/hospedagem.png" alt="imagem do Forte dos Reis Magos" />
          <div className="flex flex-col p-5 gap-1 text-start">
            <h3 className="font-medium text-2xl">{titulo || 'Título do roteiro'}</h3>
            <p className="font-regular text-base">{descricao || 'Descrição do roteiro'}</p>
          </div>
        </div>

        <form id="form-etapa3" className="flex-1 min-h-0 flex flex-col gap-4 h-80" action="">
          <Input id="titulo" type="text" placeholder="Título" className=' font-bold text-xl bg-white border-solid border-[#120F3D]' />

          {/* descrição: textarea para ocupar toda a altura disponível */}
          <Textarea  id="descricao" placeholder="Descrição" className="flex-1 w-full border-solid border-[#120F3D] bg-white min-h-0 resize-none rounded-md border px-3 py-2 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50"/>
      

          <div className="flex items-center gap-2">
            <Switch />
            <Label className="flex items-center gap-1">
              <Eye /> Visibilidade
            </Label>
          </div>
        </form>
      </div>

      <div className="flex gap-4 mt-4 w-full justify-end">
        <Button className="font-bold text-violet-600 text-sm bg-violet-100 border-solid border border-violet-600" form="form-etapa3" type="button" variant="outline">
          <CornerDownLeft /> Voltar
        </Button>
        <Button className="font-bold text-red-600 text-sm bg-red-100 border-solid border border-red-600" form="form-etapa3" type="reset" variant="outline">
          <X /> Cancelar
        </Button>
        <Button className="font-bold text-green-600 text-sm bg-green-100 border-solid border border-green-600" form="form-etapa3" type="submit" variant="outline">
          <Check /> Salvar
        </Button>
      </div>
    </div>
  )
}

export default Etapa3
