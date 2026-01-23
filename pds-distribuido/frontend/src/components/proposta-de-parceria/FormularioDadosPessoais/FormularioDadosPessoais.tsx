import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface FormularioDadosPessoaisProps {
  aoEnviar: (e: React.FormEvent) => void;
}

export default function FormularioDadosPessoais({ aoEnviar }: FormularioDadosPessoaisProps) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-10 w-full max-w-md mx-auto lg:mr-0 animate-in slide-in-from-right-4 duration-700">
      <div className="text-center mb-8">
        <h2 className="text-xl font-bold text-gray-900">Dados Pessoais</h2>
      </div>

      <form onSubmit={aoEnviar} className="space-y-5">
        {/* Nome */}
        <div className="space-y-1">
          <Label htmlFor="nome" className="text-sm font-bold ml-1">
            Nome
          </Label>
          <Input
            id="nome"
            placeholder="Digite seu nome completo"
            className="h-12 rounded-xl bg-gray-50/50"
          />
        </div>

        {/* Email */}
        <div className="space-y-1">
          <Label htmlFor="email" className="text-sm font-bold ml-1">
            E-mail
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Digite seu endereço de e-mail"
            className="h-12 rounded-xl bg-gray-50/50"
          />
        </div>

        {/* Telefone */}
        <div className="space-y-1">
          <Label htmlFor="telefone" className="text-sm font-bold ml-1">
            Telefone
          </Label>
          <Input
            id="telefone"
            placeholder="Digite seu telefone"
            className="h-12 rounded-xl bg-gray-50/50"
          />
        </div>

        {/* Bloco de seleção - Estado */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label className="text-sm font-bold ml-1">Estado</Label>
            <Select>
              <SelectTrigger className="h-12 rounded-xl bg-gray-50/50 w-full">
                <SelectValue placeholder="UF" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sp">SP</SelectItem>
                <SelectItem value="rj">RJ</SelectItem>
                <SelectItem value="rn">RN</SelectItem>
              </SelectContent>
            </Select>
          </div>

        {/* Bloco de seleção - Cidade */}
          <div className="space-y-1">
            <Label className="text-sm font-bold ml-1">Cidade</Label>
            <Select>
              <SelectTrigger className="h-12 rounded-xl bg-gray-50/50 w-full">
                <SelectValue placeholder="Cidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="natal">Natal</SelectItem>
                <SelectItem value="pipa">Pipa</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Botão de Ação */}
        <div className="pt-4">
          <Button
            type="submit"
            className="w-full h-12 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-base transition-all shadow-md hover:shadow-lg"
          >
            Continuar
          </Button>
        </div>
      </form>
    </div>
  );
}
