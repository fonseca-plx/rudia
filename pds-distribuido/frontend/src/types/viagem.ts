import { Rudiero } from "./usuario";
import { CidadeGET } from "./cidadeEstado";
import { ServicoGET } from "./servico";
import { Visibilidade } from "./geral";

export interface ViagemGET {
    id: number;
    nome: string;
    descricao: string;
    dias: number
    orcamento_total: number;    // Vem do Backend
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
    dias: number;
    viajantes_adultos: number;
    viajantes_criancas: number;
    visibilidade: Visibilidade;
    idCidadeDestino: number;
    hospedagem: number;
    lazer: number[];
    alimentacao: number[]
    transporte: number;
}