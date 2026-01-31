import { ViagemPOST } from "@/types/viagem";

export interface TipoContextoViagemPersonalizada {
    estado: EstadoViagemPersonalizada;
    atualizarAtributo: AtualizarAtributo;
    atualizarViagem: AtualizarViagem;
    atualizarEtapa: AtualizarEtapa;
    atualizarValorTotal: AtualizarValorTotal;
    resetarViagemPersonalizada: ResetarViagemPersonalizada;
}

export interface EstadoViagemPersonalizada {
    etapa: number;
    viagem: ViagemPOST;
    valor_total: number;
}

export type AtualizarAtributo = <
  C extends keyof ViagemPOST, 
> (campo: C, valor: ViagemPOST[C]) => void;

export type AcaoAtualizarAtributo<
  C extends keyof ViagemPOST = keyof ViagemPOST
> = {
  type: "ATUALIZAR_ATRIBUTO";
  payload: {
    campo: C;
    valor: ViagemPOST[C];
  };
};

export type AtualizarViagem = (payload: ViagemPOST) => void;
export type AtualizarEtapa = (etapa: number) => void;
export type ResetarViagemPersonalizada = () => void;
export type AtualizarValorTotal = (valor_total: number) => void;

export type AcaoViagemPersonalizada =
    | AcaoAtualizarAtributo
    | { type: "ATUALIZAR_VIAGEM"; payload: ViagemPOST }
    | { type: "ATUALIZAR_ETAPA"; payload: number }
    | { type: "CARREGAR_DADOS_SALVOS"; payload: EstadoViagemPersonalizada }
    | { type: "RESETAR_VIAGEM_PERSONALIZADA" }
    | { type: "ATUALIZAR_VALOR_TOTAL"; payload: number };
