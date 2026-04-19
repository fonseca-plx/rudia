'use client';

import CardServico from '../Cards/CardServico';
import BarraPesquisa from '@/components/common/BarraPesquisa/BarraPesquisa';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, Filter } from 'lucide-react';
import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada';
import { useState } from 'react';
import { useServicosPorCategoria } from '@/hooks/useServicosPorCategoria';
import ModalCardServico from '../Cards/ModalCardServico';
import { Spinner } from '@/components/ui/spinner';
import { useCategoriasServico } from '@/hooks/useCategoriasServico';

interface AreaServicoProps {
    titulo: string;
    placeholder: string;
    categoria: string;
}

export default function AreaServico({
    titulo,
    placeholder,
    categoria,
}: AreaServicoProps) {
    const {
        state: { viagem, valor_total },
        atualizarAtributo,
        atualizarValorTotal,
    } = useViagemPersonalizada();

    const { categorias, carregando: carregandoCategorias } =
        useCategoriasServico();
    const categoriaAtual =
        categorias.find((c) => c.nome === categoria)?.id ?? 0;

    const { servicos, carregando: carregandoServicos } =
        useServicosPorCategoria(
            categoriaAtual,
            viagem.cidade_destino ?? 0,
            viagem.viajantes_adultos + viagem.viajantes_criancas,
            carregandoCategorias,
        );

    const [servicoSelecionado, setServicoSelecionado] = useState<number | null>(
        null,
    );

    const abrirModal = (servicoId: number) => {
        setServicoSelecionado(servicoId);
    };

    const fecharModal = () => {
        setServicoSelecionado(null);
    };

    const servicosSelecionadosIds = (servicoId: number | number[]) => {
        switch (categoria) {
            case 'Hospedagem':
                const hospedagem = viagem.hospedagem;
                return hospedagem ? hospedagem === servicoId : false;
            case 'Lazer':
                const lazer = viagem.lazer;
                return lazer ? lazer.includes(servicoId as number) : false;
            case 'Alimentação':
                const alimentacao = viagem.alimentacao;
                return alimentacao
                    ? alimentacao.includes(servicoId as number)
                    : false;
            case 'Transporte':
                const transporte = viagem.transporte;
                return transporte ? transporte === servicoId : false;
            default:
                return false;
        }
    };

    return (
        <div className="flex flex-col mt-5 space-y-5">
            <h1 className="text-muted-foreground text-xl text-center my-5">
                {titulo}
            </h1>

            {/* Area de Filtro */}
            <div className="flex justify-center items-center gap-3">
                <BarraPesquisa placeholder={placeholder} />
                <div>
                    <Button
                        variant="ghost"
                        size="icon-lg"
                        className="cursor-pointer"
                    >
                        <Filter className="text-indigo-950 size-5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon-lg"
                        className="cursor-pointer"
                    >
                        <ArrowUpDown className="text-indigo-950 size-5" />
                    </Button>
                </div>
            </div>

            {/* Area de Cards */}
            <div className="flex flex-wrap w-[220px] md:w-[460px] lg:w-[700px] m-auto mt-8 gap-5">
                {carregandoServicos || carregandoCategorias ? (
                    <Spinner className="text-amber-600 size-10 w-full" />
                ) : (
                    servicos.map((servico) => (
                        <CardServico
                            key={servico.id}
                            servico={servico}
                            onClick={() => abrirModal(servico.id)}
                            className={
                                servicosSelecionadosIds(servico.id)
                                    ? 'border-2 border-amber-600'
                                    : 'border-none'
                            }
                        />
                    ))
                )}
            </div>

            {/* Modal do Card Clicado */}
            <ModalCardServico
                servicoId={servicoSelecionado}
                viagem={viagem}
                valor_total={valor_total}
                atualizarAtributo={atualizarAtributo}
                atualizarValorTotal={atualizarValorTotal}
                onClose={fecharModal}
            />
        </div>
    );
}
