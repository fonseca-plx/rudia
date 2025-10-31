"use client"
import { Eye } from 'lucide-react';
import { Check } from 'lucide-react';
import { Undo2 } from 'lucide-react';
import { X } from 'lucide-react';
import React from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '@radix-ui/react-label'
import { Switch } from '../ui/switch'


const Etapa3 = () => {
    const[titulo, setTitulo] = React.useState('');
    const[descricao, setDescricao] = React.useState('');

  return (
  <div className='flex flex-col items-center justify-center border border-solid border-[#120F3D] p-4 flex flex-col gap-6 p-6 w-full max-w-2xl border rounded-xl shadow'>
      <h2 className='text-2xl font-bold'>Salve o seu roteiro!</h2>
      <div className='flex flex-row gap-4'>
        <div className='flex flex-col rounded-lg bg-sky-300'>
            <img src="" alt="imagem do Forte dos Reis Magos" />
            <h3  className='font-bold text-xl'>{titulo||"Título do roteiro"}</h3>
            <p className='font-regular text-base'>{descricao||"Descrição do roteiro"}</p>
        </div>
        <div >
           <form className="flex flex-col gap-4 mt-4" id="form-etapa3" action="">
                <Input id="titulo" type="text" placeholder="Título" />
                <Input type="text" placeholder="Descrição" />
                <div className="flex flex-row gap-2">
                    <Switch></Switch >
                    <Label className='flex gap-1'><Eye/> Visibilidade</Label>
                    
                </div>
            
            </form>     
        </div>
      </div>
        <div className='flex flex-row gap-4 mt-4'>
            <Button className="font-bold text-purple-800 text-sm bg-purple-50 border-solid border-1 border-purple-800" form="form-etapa3" type="button" variant="outline"><Undo2/> Voltar</Button>
            <Button className="font-bold text-red-600 text-sm bg-red-100 border-solid border-1 border-red-600" form="form-etapa3" type="reset" variant="outline"><X/> Descartar</Button>
            <Button className="font-bold text-green-600 text-sm bg-green-100 border-solid border-1 border-green-600" form="form-etapa3" type="submit" variant="outline"><Check /> Salvar</Button>
        </div>
    </div>
  )
}

export default Etapa3
