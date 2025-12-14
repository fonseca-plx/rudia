"use client";

import EtapaInicial from "@/components/viagemPersonalizada/EtapaInicial/EtapaInicial";
import ProgressoViagemPersonalizada from "@/components/viagemPersonalizada/ProgressoViagemPersonalizada/ProgressoViagemPersonalizada";

export default function PaginaCriarViagemPersonalizada() {
  return (
    <main className="flex flex-col w-sm md:w-md lg:w-lg m-auto my-28">
        {/* BARRA DE PROGRESSO + DADOS PARCIAIS (DADOS INICIAIS E VALOR PARCIAL) */}
        <ProgressoViagemPersonalizada />

        {/* FORMULÁRIO DE DADOS INICIAIS (DESTINO, DIAS, QUANTIDADE DE PESSOAS - ADULTOS E CRIANÇAS) */}
        <EtapaInicial />

        {/* ESCOLHA DOS SERVIÇOS - HOSPEDAGEM, LAZER, ALIMENTAÇÃO, TRANSPORTE */}

        {/* FORMULÁRIO DE DADOS FINAIS (NOME, DESCRIÇÃO E VISIILIDADE) */}
    </main>
  );
}
