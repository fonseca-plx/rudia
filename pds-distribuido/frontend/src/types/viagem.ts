import { Rudiero } from "./usuario";
import { CidadeGET } from "./cidadeEstado";
import { ServicoGET } from "./servico";
import { Visibilidade } from "./geral";

export interface ViagemGET {
    id: number;
    nome: string;
    descricao: string;
    dias: number
    orcamento_total: number;
    viajantes_adultos: number;
    viajantes_criancas: number;
    visibilidade: Visibilidade;
    data_criacao: Date;
    rudiero: Rudiero;
    cidade_destino: CidadeGET;
    servicos: ServicoGET[];
}
export interface ViagemPOST {
    nome: string;
    descricao: string;
    dias: number | null;
    viajantes_adultos: number;
    viajantes_criancas: number;
    visibilidade: Visibilidade;
    cidade_destino: number | null;
    hospedagem: number | null;
    lazer: number[];
    alimentacao: number[];
    transporte: number | null;
}
