"use client";

import EtapaFinal from "@/components/viagemPersonalizada/EtapaFinal/EtapaFinal";
import EtapaInicial from "@/components/viagemPersonalizada/EtapaInicial/EtapaInicial";
import AreaServico from "@/components/viagemPersonalizada/EtapaServicos/AreaServico";
import ProgressoViagemPersonalizada from "@/components/viagemPersonalizada/ProgressoViagemPersonalizada/ProgressoViagemPersonalizada";

export default function PaginaCriarViagemPersonalizada() {
  return (
    <main className="flex flex-col w-fit m-auto my-28">
        {/* BARRA DE PROGRESSO + DADOS PARCIAIS (DADOS INICIAIS E VALOR PARCIAL) */}
        <ProgressoViagemPersonalizada />

        {/* FORMULÁRIO DE DADOS INICIAIS (DESTINO, DIAS, QUANTIDADE DE PESSOAS - ADULTOS E CRIANÇAS) */}
        {/* <EtapaInicial /> */}

        {/* ESCOLHA DOS SERVIÇOS - HOSPEDAGEM, LAZER, ALIMENTAÇÃO, TRANSPORTE */}
        {/* <AreaServico /> */}
 
        {/* FORMULÁRIO DE DADOS FINAIS (NOME, DESCRIÇÃO E VISIILIDADE) */}
        {/* <EtapaFinal /> */}
    </main>
  );
}
