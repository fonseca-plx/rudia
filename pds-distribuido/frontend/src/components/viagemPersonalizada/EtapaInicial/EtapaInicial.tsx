'use client';

import FormularioDadosIniciais from "./FormularioDadosIniciais/FormularioDadosIniciais";

export default function EtapaInicial() {
    return (
        <div className="flex flex-col justify-center items-center mt-6 space-y-4">
            {/* Formulário de dados iniciais da viagem personalizada */}
            <p className="text-muted-foreground text-sm">Preencha os dados básicos da sua viagem</p>
            <FormularioDadosIniciais />
            {/* Cards para mostruario de informações sobre a criação de uma viagem personalizada */}
        </div>
    )
}