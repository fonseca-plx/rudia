'use client';

import { Button } from '@/components/ui/button';
import CaixaMensagem from '@/components/common/CaixaMensagem/CaixaMensage';
import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada';
import { useCidades } from '@/hooks/useCidades';
import {
    CLASSES_BASE_ICONES,
    etapas,
    classesCirculo,
    classesLinha,
} from './ProgressoUtils';
import { Fragment, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { formatarPreco } from '@/lib/formatacao';

export default function ProgressoViagemPersonalizada() {
    const { cidades, carregando, erro: fetchErro } = useCidades();
    const {
        state: { etapa, viagem, valor_total },
        atualizarEtapa,
    } = useViagemPersonalizada();

    const [erros, setErros] = useState<string | null>(null);

    // Busca o estilo do circulo com o icone que representa a etapa
    const buscarEstilosCirculo = (id: number, concluida: boolean) => {
        if (etapa === id) return classesCirculo.atual;
        if (etapa > id && concluida) return classesCirculo.concluida;
        return classesCirculo.pendente;
    };

    // Busca o estilo da linha que interliga os circulos
    const buscarEstilosLinha = (
        id: number,
        concluida: boolean,
        proximaConcluida: boolean,
    ) => {
        const proximaEtapa = id + 1;

        if (etapa === proximaEtapa) {
            return concluida
                ? classesLinha.concluida_atual
                : classesLinha.pendente_atual;
        }

        if (etapa > proximaEtapa) {
            return concluida
                ? classesLinha.concluida
                : proximaConcluida
                  ? classesLinha.pendente_concluida
                  : classesLinha.pendente;
        }

        return classesLinha.pendente;
    };

    // Ir para a Próxima Etapa
    const next = () => {
        setErros(null);
        const dadosIniciaisIncompletos: string[] = [];

        if (!viagem.cidade_destino) dadosIniciaisIncompletos.push('Destino');
        if (!viagem.dias) dadosIniciaisIncompletos.push('Duração');
        if (!viagem.viajantes_adultos)
            dadosIniciaisIncompletos.push('Viajantes Adultos');

        if (dadosIniciaisIncompletos.length > 0) {
            setErros(
                `Preencha os dados para avançar: ${dadosIniciaisIncompletos.join(' | ')}`,
            );
            return;
        }

        if (etapa < 6) {
            atualizarEtapa(etapa + 1);
        }
    };

    // Ir para Etapa Anterior
    const prev = () => {
        if (etapa > 1) {
            atualizarEtapa(etapa - 1);
        }
    };

    const exibirDados = () => {
        const rudieros = viagem.viajantes_adultos + viagem.viajantes_criancas;
        const destino =
            cidades?.results.find(
                (cidade) => cidade.id === viagem.cidade_destino,
            )?.nome || 'Destino não selecionado';
        const dias = `${viagem.dias} ${viagem.dias && viagem.dias > 1 ? 'dias' : 'dia'}`;

        return (
            <>
                Viagem de <strong>{dias}</strong> para{' '}
                <strong>{destino}</strong> com{' '}
                <strong>
                    {rudieros} {rudieros === 1 ? 'Rudiero' : 'Rudieros'}
                </strong>
            </>
        );
    };

    const exibirEtapas = () => {
        return etapas.map((item, index) => {
            const isUltima = index === etapas.length - 1;
            const concluido = item.check(viagem);

            return (
                <Fragment key={item.id}>
                    {/* Círculo do Ícone */}
                    <div className={buscarEstilosCirculo(item.id, concluido)}>
                        {item.icon}
                    </div>

                    {/* Linha de Conexão */}
                    {!isUltima && (
                        <div
                            className={buscarEstilosLinha(
                                item.id,
                                concluido,
                                etapas[index + 1].check(viagem),
                            )}
                        />
                    )}
                </Fragment>
            );
        });
    };

    return (
        <div className="flex flex-col gap-5">
            {/* Dados parciais da viagem personalizada em criação */}
            <div className="flex justify-between items-center">
                <p className="text-foreground text-sm">
                    {etapa === 1 ? 'Planejando uma nova viagem' : exibirDados()}
                </p>
                <div className="flex items-center gap-1.5">
                    <p className="text-muted-foreground text-sm">
                        Orçamento necessário
                    </p>
                    <span className="text-indigo-950 text-sm">
                        {formatarPreco(valor_total)}
                    </span>
                </div>
            </div>

            {/* Barra de progresso com as etapas da criação da viagem personalizada */}
            <div className="flex justify-center items-center gap-2">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    className="hover:bg-transparent cursor-pointer"
                    onClick={prev}
                    disabled={etapa === 1}
                >
                    <ArrowLeft className={CLASSES_BASE_ICONES} />
                </Button>

                <div className="flex justify-center items-center">
                    {exibirEtapas()}
                </div>

                <Button
                    variant="ghost"
                    size="icon-sm"
                    className="hover:bg-transparent cursor-pointer"
                    onClick={next}
                    disabled={etapa === 6}
                >
                    <ArrowRight className={CLASSES_BASE_ICONES} />
                </Button>
            </div>

            {/* Exibir os Erros */}
            {erros && <CaixaMensagem mensagens={[erros]} status="ERRO" />}
        </div>
    );
}
