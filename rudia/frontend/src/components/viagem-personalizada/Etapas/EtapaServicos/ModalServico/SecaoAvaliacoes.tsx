'use client';

import CardAvaliacao from './CardAvaliacao';
import { Button } from '@/components/ui/button';
import { AvaliacaoDTO } from '@/schemas/geral.schema';

interface SecaoAvaliacoesProps {
    total: number;
    avaliacoes: AvaliacaoDTO[];
    carregando: boolean;
    erro: string | null;
}

export default function SecaoAvaliacoes({
    total,
    avaliacoes,
    carregando,
    erro,
}: SecaoAvaliacoesProps) {
    const LIMITE_PREVIEW = 3;

    return (
        <section className="space-y-2.5">
            <h2 className="text-lg font-bold">Avaliações ({total})</h2>

            {carregando && (
                <p className="text-sm text-muted-foreground">
                    Carregando avaliações...
                </p>
            )}

            {erro && <p className="text-sm text-destructive">{erro}</p>}

            {!carregando && !erro && (
                <>
                    <div className="flex gap-3">
                        {avaliacoes
                            .slice(0, LIMITE_PREVIEW)
                            .map((avaliacao) => (
                                <CardAvaliacao
                                    key={avaliacao.id}
                                    avaliacao={avaliacao}
                                />
                            ))}
                    </div>

                    {avaliacoes.length > LIMITE_PREVIEW && (
                        <div className="flex justify-end mt-4">
                            <Button
                                variant="outline"
                                size="sm"
                                className="border-amber-600 text-amber-600 hover:border-amber-600 hover:text-amber-600 cursor-pointer"
                            >
                                Ver mais
                            </Button>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}
