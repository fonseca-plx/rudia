'use client';

import CardInformativo from "../Cards/CardInformativo";
import FormularioDadosIniciais from "./FormularioDadosIniciais/FormularioDadosIniciais";
import { infoViagemPersonalizada } from "@/lib/utils/dados/CardsInformativos";

export default function EtapaInicial() {
    return (
        <div className="flex flex-col items-center mt-6 space-y-4">
            {/* Formulário de dados iniciais da viagem personalizada */}
            <p className="text-muted-foreground text-sm">Preencha os dados básicos da sua viagem</p>
            <FormularioDadosIniciais />

            {/* Cards para mostruario de informações sobre a criação de uma viagem personalizada */}
            <div className="flex flex-col justify-center items-center mt-8">
                <h1 className="text-indigo-950 text-2xl font-bold text-start w-full mb-4">Crie uma viagem e aproveite!</h1>
                <div className="flex flex-wrap w-[220px] md:w-[460px] lg:w-[700px] gap-5">
                    { infoViagemPersonalizada.map((card, index) => (
                            <CardInformativo 
                                key={index}
                                titulo={card.titulo} 
                                descricao={card.descricao} 
                                imagemUrl={card.imagemUrl}
                            />
                    )) }
                </div>
            </div>
        </div>
    )
}