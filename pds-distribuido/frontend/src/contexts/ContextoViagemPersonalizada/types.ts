import { ViagemPOST } from "@/types/viagem";

export interface TipoContextoViagemPersonalizada {
    estado: EstadoViagemPersonalizada;
    atualizarAtributo: AtualizarAtributo;
    atualizarViagem: AtualizarViagem;
    atualizarEtapa: AtualizarEtapa;
    resetarViagemPersonalizada: ResetarViagemPersonalizada;
}

export interface EstadoViagemPersonalizada {
    etapaAtual: Etapas;
    viagem: ViagemPOST;
}

export type Etapas = 1 | 2 | 3 | 4 | 5 | 6;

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
export type AtualizarEtapa = (etapa: Etapas) => void;
export type ResetarViagemPersonalizada = () => void;

export type AcaoViagemPersonalizada =
    | AcaoAtualizarAtributo
    | { type: "ATUALIZAR_VIAGEM"; payload: ViagemPOST }
    | { type: "ATUALIZAR_ETAPA"; payload: Etapas }
    | { type: "CARREGAR_DADOS_SALVOS"; payload: EstadoViagemPersonalizada }
    | { type: "RESETAR_VIAGEM_PERSONALIZADA" };
