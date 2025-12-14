'use client';

import CampoSelecao from "./CampoSelecao";

export default function FormularioDadosIniciais() {
    return (
        <div className="flex items-center p-1.5 gap-1.5 border-2 border-amber-600 rounded-md text-[12px]">
            {/* Selecionar Cidade de Destino */}
            <CampoSelecao />

            {/* Informar a Quantidade de Dias */}
        </div>
    )
}