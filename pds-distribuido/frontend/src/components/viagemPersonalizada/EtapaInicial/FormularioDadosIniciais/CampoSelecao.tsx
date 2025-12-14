'use client';

import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { Cidade } from "@/types/cidadeEstado";
import { MapPin } from "lucide-react";
import { useState } from "react";

const cidadesMock: Cidade[] = [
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

export default function CampoSelecao() {
    const [cidades, setCidades] = useState<Cidade[]>(cidadesMock);
    const [cidadeDestino, setCidadeDestino] = useState<number | null>(null);

    const cidadesSelecionaveis = () => {
        return cidades.map((cidade: Cidade) => (
            <SelectItem key={cidade.id} value={`${cidade.id}`}>
                {cidade.nome}
            </SelectItem>
        ));
    }

    return (
        <Select
            value={cidadeDestino?.toString() ?? undefined}
            onValueChange={(novoValor) => setCidadeDestino(novoValor ? Number(novoValor) : null)}
        >
            <SelectTrigger className="bg-neutral-100 border-none focus-visible:ring-0 focus:outline-none cursor-pointer">
                <MapPin
                    className={`size-4 ${
                        cidadeDestino ? 'text-amber-600' : 'text-muted-foreground'
                    }`}
                />
                <span className={`text-sm ${cidadeDestino ? 'text-amber-600' : 'text-muted-foreground'}`}>
                    { cidadeDestino
                        ? cidades.find(
                              (cidade) => cidade.id === cidadeDestino,
                          )?.nome
                        : 'Onde'
                    }
                </span>
            </SelectTrigger>

            <SelectContent className="hidden">
                { cidadesSelecionaveis() }
            </SelectContent>
        </Select>
    );
}
