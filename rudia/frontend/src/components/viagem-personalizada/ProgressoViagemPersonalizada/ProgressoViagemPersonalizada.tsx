'use client';

import { Button } from '@/components/ui/button';

import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada/ContextoViagemPersonalizada';
import { formatarDias, formatarPreco } from '@/lib/formatacao';
import { useState } from 'react';
import {
    ArrowLeft,
    ArrowRight,
    BusFront,
    FerrisWheel,
    Hotel,
    Luggage,
    Plane,
    Utensils,
} from 'lucide-react';
import { useObterCidades } from '@/hooks/useCidades';
import CaixaMensagens from '@/components/common/CaixaMensagens/CaixaMensagens';

export default function ProgressoViagemPersonalizada() {
    const [erros, setErros] = useState<string[]>([]);
    const { cidades, carregando, erro } = useObterCidades();
    const { estado, atualizarEtapa } = useViagemPersonalizada();
    const { etapa, viagem } = estado;

    // Classes CSS para os diferentes estados das etapas e linhas de progresso
    const classesBaseEtapa =
        'flex justify-center items-center w-8 h-8 rounded-full text-white transition-all duration-300 ease-in-out';
    const classesBaseLinha = 'h-1 w-8 md:w-16 lg:w-24';

    const classesEtapaConcluida = `${classesBaseEtapa} bg-green-800 scale-110`;
    const classesEtapaAtual = `${classesBaseEtapa} bg-amber-600 scale-120`;
    const classesEtapaAConcluir = `${classesBaseEtapa} bg-muted-foreground scale-100`;

    const classesIcones = 'size-5';

    const classesLinhaProgressoConcluida = `${classesBaseLinha} bg-green-800`;
    const classesLinhaProgressoConcluidaAtual = `${classesBaseLinha} bg-linear-to-r from-green-800 to-amber-600`;
    const classesLinhaProgressoAConcluir = `${classesBaseLinha} bg-muted-foreground`;
    const classesLinhaProgressoAConcluirAtual = `${classesBaseLinha} bg-linear-to-r from-muted-foreground to-amber-600`;
    const classesLinhaProgressoAConcluirConcluida = `${classesBaseLinha} bg-linear-to-r from-muted-foreground to-green-800`;

    const etapaPosterior = () => {
        if (
            !viagem.cidade_destino ||
            !viagem.dias ||
            !(viagem.viajantes_adultos + viagem.viajantes_criancas > 0)
        ) {
            setErros([
                'Por favor, preencha todos os dados iniciais antes de avançar.',
            ]);
            return;
        }

        if (etapa < 6) {
            atualizarEtapa(etapa + 1);
            setErros([]);
        }
    };

    const etapaAnterior = () => {
        if (etapa > 1) {
            atualizarEtapa(etapa - 1);
        }
    };

    const dadosIniciais = () => {
        const rudieros = viagem.viajantes_adultos + viagem.viajantes_criancas;
        const destino =
            cidades?.results.find(
                (cidade) => cidade.id === viagem.cidade_destino,
            )?.nome || 'Destino não selecionado';

        return (
            <>
                Viagem de <strong>{formatarDias(viagem.dias)}</strong> para{' '}
                <strong>{destino}</strong> com{' '}
                <strong>
                    {rudieros} {rudieros === 1 ? 'rudiero' : 'rudieros'}
                </strong>
            </>
        );
    };

    return (
        <div className="flex flex-col gap-5">
            {/* Dados parciais da viagem personalizada em criação */}
            <div className="flex justify-between items-center">
                <p className="text-foreground text-sm">
                    {etapa === 1
                        ? 'Planejando uma nova viagem'
                        : dadosIniciais()}
                </p>
                <div className="flex items-center gap-1.5">
                    <p className="text-muted-foreground text-sm">
                        Orçamento necessário
                    </p>
                    <span className="text-indigo-950 text-sm">
                        {formatarPreco(estado.valor_total)}
                    </span>
                </div>
            </div>

            {/* Barra de progresso com as etapas da criação da viagem personalizada */}
            <div className="flex justify-center items-center gap-2">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    className="hover:bg-transparent cursor-pointer"
                    onClick={etapaAnterior}
                    disabled={etapa === 1}
                >
                    <ArrowLeft className={classesIcones} />
                </Button>

                <div className="flex justify-center items-center">
                    <div
                        className={
                            etapa === 1
                                ? classesEtapaAtual
                                : etapa > 1
                                  ? classesEtapaConcluida
                                  : classesEtapaAConcluir
                        }
                    >
                        <Luggage className={classesIcones} />
                    </div>
                    <div
                        className={
                            etapa === 2
                                ? classesLinhaProgressoConcluidaAtual
                                : etapa > 2
                                  ? classesLinhaProgressoConcluida
                                  : classesLinhaProgressoAConcluir
                        }
                    ></div>
                    <div
                        className={
                            etapa === 2
                                ? classesEtapaAtual
                                : etapa > 2 && viagem.hospedagem
                                  ? classesEtapaConcluida
                                  : classesEtapaAConcluir
                        }
                    >
                        <Hotel className={classesIcones} />
                    </div>
                    <div
                        className={
                            etapa === 3 && viagem.hospedagem
                                ? classesLinhaProgressoConcluidaAtual // ETAPA ANTERIOR OK, ETAPA ATUAL EM PROGRESSO
                                : etapa === 3 && !viagem.hospedagem
                                  ? classesLinhaProgressoAConcluirAtual // ETAPA ANTERIOR A CONCLUIR, ETAPA ATUAL EM PROGRESSO
                                  : etapa > 3 && viagem.hospedagem
                                    ? classesLinhaProgressoConcluida // ETAPA ANTERIOR OK, ETAPA ATUAL OK
                                    : etapa > 3 && viagem.lazer.length >= 1
                                      ? classesLinhaProgressoAConcluirConcluida // ETAPA ANTERIOR A CONCLUIR, ETAPA ATUAL OK
                                      : classesLinhaProgressoAConcluir // ETAPA ANTERIOR A CONCLUIR, ETAPA ATUAL A CONCLUIR
                        }
                    ></div>
                    <div
                        className={
                            etapa === 3
                                ? classesEtapaAtual
                                : etapa > 3 && viagem.lazer.length >= 1
                                  ? classesEtapaConcluida
                                  : classesEtapaAConcluir
                        }
                    >
                        <FerrisWheel className={classesIcones} />
                    </div>
                    <div
                        className={
                            etapa === 4 && viagem.lazer.length >= 1
                                ? classesLinhaProgressoConcluidaAtual // ETAPA ANTERIOR OK, ETAPA ATUAL EM PROGRESSO
                                : etapa === 4 && !(viagem.lazer.length >= 1)
                                  ? classesLinhaProgressoAConcluirAtual // ETAPA ANTERIOR A CONCLUIR, ETAPA ATUAL EM PROGRESSO
                                  : etapa > 4 && viagem.lazer.length >= 1
                                    ? classesLinhaProgressoConcluida // ETAPA ANTERIOR OK, ETAPA ATUAL OK
                                    : etapa > 4 &&
                                        viagem.alimentacao.length >= 1
                                      ? classesLinhaProgressoAConcluirConcluida // ETAPA ANTERIOR A CONCLUIR, ETAPA ATUAL OK
                                      : classesLinhaProgressoAConcluir // ETAPA ANTERIOR A CONCLUIR, ETAPA ATUAL A CONCLUIR
                        }
                    ></div>
                    <div
                        className={
                            etapa === 4
                                ? classesEtapaAtual
                                : etapa > 4 && viagem.alimentacao.length >= 1
                                  ? classesEtapaConcluida
                                  : classesEtapaAConcluir
                        }
                    >
                        <Utensils className={classesIcones} />
                    </div>
                    <div
                        className={
                            etapa === 5 && viagem.alimentacao.length >= 1
                                ? classesLinhaProgressoConcluidaAtual // ETAPA ANTERIOR OK, ETAPA ATUAL EM PROGRESSO
                                : etapa === 5 &&
                                    !(viagem.alimentacao.length >= 1)
                                  ? classesLinhaProgressoAConcluirAtual // ETAPA ANTERIOR A CONCLUIR, ETAPA ATUAL EM PROGRESSO
                                  : etapa > 5 && viagem.alimentacao.length >= 1
                                    ? classesLinhaProgressoConcluida // ETAPA ANTERIOR OK, ETAPA ATUAL OK
                                    : etapa > 5 && viagem.transporte
                                      ? classesLinhaProgressoAConcluirConcluida // ETAPA ANTERIOR A CONCLUIR, ETAPA ATUAL OK
                                      : classesLinhaProgressoAConcluir // ETAPA ANTERIOR A CONCLUIR, ETAPA ATUAL A CONCLUIR
                        }
                    ></div>
                    <div
                        className={
                            etapa === 5
                                ? classesEtapaAtual
                                : etapa > 5 && viagem.transporte
                                  ? classesEtapaConcluida
                                  : classesEtapaAConcluir
                        }
                    >
                        <BusFront className={classesIcones} />
                    </div>
                    <div
                        className={
                            etapa === 6 && viagem.transporte
                                ? classesLinhaProgressoConcluidaAtual // ETAPA ANTERIOR OK, ETAPA ATUAL EM PROGRESSO
                                : etapa === 6 && !viagem.transporte
                                  ? classesLinhaProgressoAConcluirAtual // ETAPA ANTERIOR A CONCLUIR, ETAPA ATUAL EM PROGRESSO
                                  : classesLinhaProgressoAConcluir // ETAPA ANTERIOR A CONCLUIR, ETAPA ATUAL A CONCLUIR
                        }
                    ></div>
                    <div
                        className={
                            etapa === 6
                                ? classesEtapaAtual
                                : etapa > 6
                                  ? classesEtapaConcluida
                                  : classesEtapaAConcluir
                        }
                    >
                        <Plane className={classesIcones} />
                    </div>
                </div>

                <Button
                    variant="ghost"
                    size="icon-sm"
                    className="hover:bg-transparent cursor-pointer"
                    onClick={etapaPosterior}
                    disabled={etapa === 6}
                >
                    <ArrowRight className={classesIcones} />
                </Button>
            </div>

            {/* Colocar os erros */}
            <div
                className={`m-auto mt-2 ${erros.length > 0 ? 'block' : 'hidden'}`}
            >
                {erros && (
                    <CaixaMensagens
                        mensagens={{
                            sucesso: false,
                            mensagens: { general: erros },
                        }}
                    />
                )}
            </div>
        </div>
    );
}
