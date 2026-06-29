'use client';

import CardReduzidoServico from './CardReduzidoServico';
import { ServicosViagemDTO } from '@/schemas/viagem.schema';

interface ListaServicosViagemProps {
    servicos: ServicosViagemDTO;
}

export default function ListaServicosViagem({
    servicos,
}: ListaServicosViagemProps) {
    const { hospedagem, transporte, alimentacao, lazer } = servicos;
    const todosServicos = [
        hospedagem,
        transporte,
        ...alimentacao,
        ...lazer,
    ].filter(Boolean);

    return (
        <section className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
                Serviços da viagem
            </h3>

            <div className="flex flex-col items-start gap-3 h-44 overflow-y-scroll">
                {todosServicos.map((servico) => (
                    <CardReduzidoServico key={servico.id} servico={servico} />
                ))}
            </div>
        </section>
    );
}
