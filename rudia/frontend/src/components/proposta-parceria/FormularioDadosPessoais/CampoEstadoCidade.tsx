'use client';

import { useState } from 'react';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CidadeGET, EstadoGET } from '@/types/cidadeEstado';

// Mock de estados brasileiros
const estadosMock: EstadoGET[] = [
  { id: 1, nome: "Rio de Janeiro", sigla: "RJ" },
  { id: 2, nome: "São Paulo", sigla: "SP" },
  { id: 3, nome: "Minas Gerais", sigla: "MG" },
  { id: 4, nome: "Bahia", sigla: "BA" },
  { id: 5, nome: "Ceará", sigla: "CE" },
  { id: 6, nome: "Paraná", sigla: "PR" },
  { id: 7, nome: "Rio Grande do Sul", sigla: "RS" },
  { id: 8, nome: "Pernambuco", sigla: "PE" },
  { id: 9, nome: "Amazonas", sigla: "AM" },
  { id: 10, nome: "Distrito Federal", sigla: "DF" },
  { id: 11, nome: "Espírito Santo", sigla: "ES" },
  { id: 12, nome: "Goiás", sigla: "GO" },
  { id: 13, nome: "Alagoas", sigla: "AL" },
  { id: 14, nome: "Mato Grosso do Sul", sigla: "MS" },
  { id: 15, nome: "Piauí", sigla: "PI" },
  { id: 16, nome: "Pará", sigla: "PA" },
  { id: 17, nome: "Rio Grande do Norte", sigla: "RN" },
  { id: 18, nome: "Paraíba", sigla: "PB" },
  { id: 19, nome: "Sergipe", sigla: "SE" },
  { id: 20, nome: "Maranhão", sigla: "MA" },
  { id: 21, nome: "Acre", sigla: "AC" },
  { id: 22, nome: "Amapá", sigla: "AP" },
  { id: 23, nome: "Mato Grosso", sigla: "MT" },
  { id: 24, nome: "Rondônia", sigla: "RO" },
  { id: 25, nome: "Roraima", sigla: "RR" },
  { id: 26, nome: "Santa Catarina", sigla: "SC" },
  { id: 27, nome: "Tocantins", sigla: "TO" },
];

// Mock de cidades brasileiras
const cidadesMock: CidadeGET[] = [
  { id: 1, nome: "Rio de Janeiro", estado: { id: 1, nome: "Rio de Janeiro", sigla: "RJ" } },
  { id: 2, nome: "São Paulo", estado: { id: 2, nome: "São Paulo", sigla: "SP" } },
  { id: 3, nome: "Belo Horizonte", estado: { id: 3, nome: "Minas Gerais", sigla: "MG" } },
  { id: 4, nome: "Salvador", estado: { id: 4, nome: "Bahia", sigla: "BA" } },
  { id: 5, nome: "Fortaleza", estado: { id: 5, nome: "Ceará", sigla: "CE" } },
  { id: 6, nome: "Curitiba", estado: { id: 6, nome: "Paraná", sigla: "PR" } },
  { id: 7, nome: "Porto Alegre", estado: { id: 7, nome: "Rio Grande do Sul", sigla: "RS" } },
  { id: 8, nome: "Recife", estado: { id: 8, nome: "Pernambuco", sigla: "PE" } },
  { id: 9, nome: "Manaus", estado: { id: 9, nome: "Amazonas", sigla: "AM" } },
  { id: 10, nome: "Brasília", estado: { id: 10, nome: "Distrito Federal", sigla: "DF" } },
  { id: 11, nome: "Vitória", estado: { id: 11, nome: "Espírito Santo", sigla: "ES" } },
  { id: 12, nome: "Goiânia", estado: { id: 12, nome: "Goiás", sigla: "GO" } },
  { id: 13, nome: "Maceió", estado: { id: 13, nome: "Alagoas", sigla: "AL" } },
  { id: 14, nome: "Campo Grande", estado: { id: 14, nome: "Mato Grosso do Sul", sigla: "MS" } },
  { id: 15, nome: "Teresina", estado: { id: 15, nome: "Piauí", sigla: "PI" } },
  { id: 16, nome: "Belém", estado: { id: 16, nome: "Pará", sigla: "PA" } },
  { id: 17, nome: "Natal", estado: { id: 17, nome: "Rio Grande do Norte", sigla: "RN" } },
  { id: 18, nome: "João Pessoa", estado: { id: 18, nome: "Paraíba", sigla: "PB" } },
  { id: 19, nome: "Aracaju", estado: { id: 19, nome: "Sergipe", sigla: "SE" } },
  { id: 20, nome: "São Luís", estado: { id: 20, nome: "Maranhão", sigla: "MA" } },
];

export default function CampoEstadoCidade() {
  const [estadoSelecionado, setEstadoSelecionado] = useState<number | undefined>();
  const [cidadeSelecionada, setCidadeSelecionada] = useState<number | undefined>();

  // Filtra cidades baseado no estado selecionado
  const cidadesFiltradas = estadoSelecionado
    ? cidadesMock.filter((cidade) => cidade.estado.id === estadoSelecionado)
    : [];

  const handleEstadoChange = (valor: string) => {
    const novoEstadoId = parseInt(valor);
    setEstadoSelecionado(novoEstadoId);
    setCidadeSelecionada(undefined); // Limpa a cidade ao mudar o estado
  };

  const handleCidadeChange = (valor: string) => {
    setCidadeSelecionada(parseInt(valor));
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Bloco de seleção - Estado */}
      <div className="space-y-1">
        <Label className="text-sm font-bold ml-1">Estado</Label>
        <Select
          value={estadoSelecionado?.toString()}
          onValueChange={handleEstadoChange}
        >
          <SelectTrigger className="h-12 rounded-xl bg-gray-50/50 w-full">
            <SelectValue placeholder="UF" />
          </SelectTrigger>
          <SelectContent>
            {estadosMock.map((estado) => (
              <SelectItem key={estado.id} value={estado.id.toString()}>
                {estado.sigla}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Bloco de seleção - Cidade */}
      <div className="space-y-1">
        <Label className="text-sm font-bold ml-1">Cidade</Label>
        <Select
          value={cidadeSelecionada?.toString()}
          onValueChange={handleCidadeChange}
          disabled={!estadoSelecionado}
        >
          <SelectTrigger className="h-12 rounded-xl bg-gray-50/50 w-full">
            <SelectValue placeholder="Cidade" />
          </SelectTrigger>
          <SelectContent>
            {cidadesFiltradas.map((cidade) => (
              <SelectItem key={cidade.id} value={cidade.id.toString()}>
                {cidade.nome}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
