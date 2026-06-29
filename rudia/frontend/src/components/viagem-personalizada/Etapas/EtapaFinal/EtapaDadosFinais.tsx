'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada';
import { ErrosKeys } from '@/contexts/ContextoViagemPersonalizada/types';
import { useAutenticacao } from '@/contexts/ContextoAutenticacao';
import { useSalvarViagem } from '@/hooks/useSalvarViagem';
import { VisibilidadeTypeDTO } from '@/schemas/geral.schema';
import {
    CriarViagemRequestSchema,
    ViagemPersonalizadaStateDTO,
} from '@/schemas/viagem.schema';
import { Check, Lock, Unlock, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { buscarErrosPorEtapa } from '@/lib/buscar-erros';
import { ApiError } from '@/api/ApiError';
import { criarErrosVazios } from '@/contexts/ContextoViagemPersonalizada/reducer';

export default function EtapaDadosFinais() {
    const {
        state: { viagem, erros },
        atualizarAtributo,
        atualizarEtapa,
        resetViagemPersonalizada,
        setErros,
        setServerErro,
        cleanErros,
    } = useViagemPersonalizada();

    const { usuario } = useAutenticacao();
    const router = useRouter();
    const toastKey = 'viagem-salva';
    const sessionToastKey = 'rudia-toast';

    const { carregando, salvar: salvarViagem } = useSalvarViagem();

    const { nome, descricao, visibilidade } = viagem;

    const VisibilidadeType: Record<VisibilidadeTypeDTO, VisibilidadeTypeDTO> = {
        PUBLICO: 'PUBLICO',
        PRIVADO: 'PRIVADO',
    };

    const irParaErro = (
        erros: Record<keyof ViagemPersonalizadaStateDTO | 'server', string[]>,
    ) => {
        const errosPorEtapa = buscarErrosPorEtapa(erros);

        const etapaComErro = Object.entries(errosPorEtapa).find(
            ([, erros]) => erros.length > 0,
        )?.[0];

        if (etapaComErro) atualizarEtapa(Number(etapaComErro));
    };

    const salvar = async () => {
        try {
            // Validar antes de fazer o fetch para a API
            const resultado = CriarViagemRequestSchema.safeParse(viagem);
            if (!resultado.success) {
                const treeErrors = z.treeifyError(resultado.error);
                const errosMapeados = Object.fromEntries(
                    ErrosKeys.map((key) => [
                        key,
                        treeErrors.properties?.[key]?.errors ?? [],
                    ]),
                ) as Record<keyof ViagemPersonalizadaStateDTO, string[]>;

                setErros(errosMapeados);
                irParaErro({ ...errosMapeados, server: [] });
                return;
            }

            cleanErros();

            await salvarViagem(resultado.data);

            descartar();

            const destino = usuario?.username ? `/${usuario.username}` : '/';
            if (usuario?.username)
                sessionStorage.setItem(sessionToastKey, toastKey);

            router.push(destino);
        } catch (err) {
            if (err instanceof ApiError) {
                if (err.status === 400) {
                    const erros = err.data as Record<
                        keyof ViagemPersonalizadaStateDTO,
                        string[]
                    >;

                    setErros(erros);
                    irParaErro({ ...erros, server: [] });

                    return;
                }
            }

            setServerErro([
                'Estamos enfrentando problemas para salvar sua viagem!',
            ]);
        }
    };

    const descartar = () => resetViagemPersonalizada();

    return (
        <div className="mt-10 space-y-6">
            <h1 className="text-xl text-center">Salve a sua viagem!</h1>

            <div className="max-w-lg m-auto">
                <div className="flex flex-col gap-2">
                    <Input
                        placeholder="Nome da Viagem"
                        value={nome}
                        className={`
                            my-0
                            px-4 py-5
                            border border-muted-foreground
                            focus-visible:outline-none focus-visible:ring-0 focus-visible:border-muted-foreground
                            ${erros.nome.length > 0 && 'border-red-600'}
                        `}
                        onChange={(e) =>
                            atualizarAtributo('nome', e.target.value)
                        }
                        disabled={carregando}
                    />
                    {erros.nome.length > 0 && (
                        <span className="text-red-600 text-sm">
                            {erros.nome.join(', ')}
                        </span>
                    )}

                    <Textarea
                        placeholder="Descrição da Viagem"
                        value={descricao}
                        className={`
                            min-h-64
                            px-4 py-3
                            border border-muted-foreground
                            focus-visible:outline-none focus-visible:ring-0 focus-visible:border-muted-foreground
                            ${erros.nome.length > 0 && 'border-red-600'}
                        `}
                        onChange={(e) =>
                            atualizarAtributo('descricao', e.target.value)
                        }
                        disabled={carregando}
                    />
                    {erros.descricao.length > 0 && (
                        <span className="text-red-600 text-sm">
                            {erros.descricao.join(', ')}
                        </span>
                    )}
                </div>

                <div className="flex justify-between items-center mt-8">
                    <div className="flex items-center gap-4">
                        <span className="text-muted-foreground">
                            Visibilidade
                        </span>

                        <button
                            type="button"
                            className="border border-amber-600 w-16 h-9 rounded-full cursor-pointer"
                            onClick={() =>
                                atualizarAtributo(
                                    'visibilidade',
                                    VisibilidadeType[
                                        visibilidade ===
                                        VisibilidadeType.PRIVADO
                                            ? VisibilidadeType.PUBLICO
                                            : VisibilidadeType.PRIVADO
                                    ],
                                )
                            }
                            disabled={carregando}
                        >
                            <div
                                className={`bg-amber-600 flex justify-center items-center w-7 h-7 rounded-full transition-transform
                                    ${visibilidade === VisibilidadeType.PRIVADO ? 'translate-x-1' : 'translate-x-7.5'}`}
                            >
                                {visibilidade === VisibilidadeType.PRIVADO ? (
                                    <Lock className="text-white font-bold size-4" />
                                ) : (
                                    <Unlock className="text-white font-bold size-4" />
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
        </div>
    );
}
