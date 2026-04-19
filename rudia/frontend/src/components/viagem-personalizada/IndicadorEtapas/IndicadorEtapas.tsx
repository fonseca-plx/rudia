'use client';

import ResumoViagem from './Informacoes/ResumoViagem';
import OrcamentoViagem from './Informacoes/OrcamentoViagem';
import NavegacaoEtapas from './Navegacao/NavegacaoEtapas';

export default function IndicadorEtapas() {
    return (
        <div className="flex flex-col gap-5">
            {/* Resumo e Orçamento */}
            <div className="flex justify-between items-center">
                <ResumoViagem />
                <OrcamentoViagem />
            </div>

            {/* Barra de Progresso */}
            <NavegacaoEtapas />
        </div>
    );
}
