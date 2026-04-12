'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada';
import { Check, Lock, Unlock, X } from 'lucide-react';
import { Visibilidade } from '@/types/geral';
import { useState } from 'react';
import CaixaMensagens from '@/components/common/CaixaMensagens/CaixaMensagens';
import { useSalvarViagem } from '@/hooks/useSalvarViagem';
import ModalSucesso from '../Cards/ModalSucesso';

export default function EtapaFinal() {
    const {
        estado,
        atualizarAtributo,
        atualizarEtapa,
        resetarViagemPersonalizada,
    } = useViagemPersonalizada();

    const { viagem } = estado;
    const {
        nome,
        descricao,
        visibilidade,
        hospedagem,
        lazer,
        alimentacao,
        transporte,
    } = viagem;

    const { salvar: salvarViagem, carregando } = useSalvarViagem();

    const [erro, setErro] = useState<string | null>(null);
    const [modalSucessoOpen, setModalSucessoOpen] = useState(false);

    const salvar = async () => {
        setErro(null);

        if (
            !nome ||
            !descricao ||
            !hospedagem ||
            !lazer ||
            !alimentacao ||
            !transporte
        ) {
            setErro('Por favor, preencha todas as informações.');
            return;
        }

        try {
            const resposta = await salvarViagem(viagem);
            setModalSucessoOpen(true);
        } catch {
            setErro('Erro ao salvar a viagem personalizada.');
        }
    };

    const descartar = () => {
        atualizarEtapa(1);
        resetarViagemPersonalizada();
    };

    return (
        <div className="mt-12 space-y-6">
            {erro && (
                <CaixaMensagens
                    mensagens={{
                        sucesso: false,
                        mensagens: { general: [erro] },
                    }}
                />
            )}

            <h1 className="text-xl text-center">Salve a sua viagem!</h1>

            <div className="max-w-lg m-auto">
                <div className="flex flex-col gap-4">
                    <Input
                        placeholder="Nome da Viagem"
                        value={nome}
                        className="
                            px-4 py-5
                            border border-muted-foreground
                            focus-visible:outline-none focus-visible:ring-0 focus-visible:border-muted-foreground
                        "
                        onChange={(e) =>
                            atualizarAtributo('nome', e.target.value)
                        }
                        disabled={carregando}
                    />

                    <Textarea
                        placeholder="Descrição da Viagem"
                        value={descricao}
                        className="
                            min-h-64
                            px-4 py-3
                            border border-muted-foreground
                            focus-visible:outline-none focus-visible:ring-0 focus-visible:border-muted-foreground
                        "
                        onChange={(e) =>
                            atualizarAtributo('descricao', e.target.value)
                        }
                        disabled={carregando}
                    />
                </div>

                <div className="flex justify-between items-center mt-8">
                    <div className="flex items-center gap-4">
                        <span className="text-muted-foreground">
                            Visibilidade
                        </span>
                        <button
                            type="button"
                            className="border border-foreground w-16 h-8 rounded-full cursor-pointer"
                            onClick={() =>
                                atualizarAtributo(
                                    'visibilidade',
                                    visibilidade === Visibilidade.PUBLICO
                                        ? Visibilidade.PRIVADO
                                        : Visibilidade.PUBLICO,
                                )
                            }
                            disabled={carregando}
                        >
                            <div
                                className={`bg-indigo-950 flex justify-center items-center w-8 h-full rounded-full transition-transform
                ${visibilidade === Visibilidade.PRIVADO ? 'translate-x-0' : 'translate-x-8'}`}
                            >
                                {visibilidade === Visibilidade.PRIVADO ? (
                                    <Lock className="text-white font-bold size-5" />
                                ) : (
                                    <Unlock className="text-white font-bold size-5" />
                                )}
                            </div>
                        </button>
                    </div>

                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            className="text-green-800 border-green-800 hover:text-green-800 hover:border-green-800 cursor-pointer"
                            onClick={salvar}
                            disabled={carregando}
                        >
                            <Check />
                            {carregando ? 'Salvando...' : 'Salvar'}
                        </Button>

                        <Button
                            variant="outline"
                            className="text-accent-foreground border-accent-foreground hover:text-accent-foreground hover:border-accent-foreground cursor-pointer"
                            onClick={descartar}
                            disabled={carregando}
                        >
                            <X /> Descartar
                        </Button>
                    </div>
                </div>
            </div>

            <ModalSucesso
                open={modalSucessoOpen}
                onOpenChange={setModalSucessoOpen}
                onFinish={() => {
                    setModalSucessoOpen(false);
                    resetarViagemPersonalizada();
                }}
            />
        </div>
    );
}
