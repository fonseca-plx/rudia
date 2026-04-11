'use client';

import React, { useEffect, useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@radix-ui/react-label';
import { CornerDownLeft, Check, X, Eye, EyeOff } from 'lucide-react';
import { Visibilidade } from '@/types/InterfacesRequisicao';
import { fetchRoteiroPOST } from '@/api/requisicaoRoteiro';
import { useRoteiroContext } from '@/app/roteiro/context/RoteiroContext';
import ModalSucesso from '../../viagem-personalizada/Cards/ModalSucesso';

export default function ModalFormFinal() {
    const {
        state,
        setAtributo,
        resetProgressoRoteiro,
        setEtapaAtual,
        setSubEtapaAtual,
    } = useRoteiroContext();
    const { etapa1, etapa2, etapa3 } = state.roteiro;
    const { etapaAtual } = state.progresso;

    const [modalAberto, setModalAberto] = useState(false);
    const [modalSucessoAberto, setModalSucessoAberto] = useState(false);

    useEffect(() => {
        if (etapaAtual === 3) setModalAberto(true);
    }, [etapaAtual]);

    const voltarParaEtapa2 = () => {
        setModalAberto(false);
        setEtapaAtual(2);
        setSubEtapaAtual('Transporte');
    };

    const finalizarCriacaoRoteiro = () => {
        setModalSucessoAberto(false);
    };

    const salvarRoteiro = async () => {
        try {
            await fetchRoteiroPOST(etapa1, etapa2, etapa3);
            setModalAberto(false);
            resetProgressoRoteiro();
            setModalSucessoAberto(true);
        } catch (error) {
            console.error('Erro ao salvar roteiro:', error);
        }
    };

    return (
        <>
            <Dialog
                open={modalAberto}
                onOpenChange={(isOpen) => {
                    if (!isOpen) {
                        voltarParaEtapa2();
                    } else {
                        setModalAberto(true);
                    }
                }}
            >
                <DialogContent className="modal flex flex-col bg-[#F2F2ED] items-center justify-center border border-solid border-[#120F3D] p-6 w-full rounded-xl shadow">
                    <DialogHeader className="text-center">
                        <DialogTitle className="text-3xl font-bold mb-4">
                            Salve o seu roteiro!
                        </DialogTitle>
                    </DialogHeader>

                    <div className="flex gap-4 w-full">
                        <div className="shrink-0 drop-shadow-md flex flex-col rounded-lg bg-white w-60 h-80">
                            <img
                                src="/imagens/hospedagem.png"
                                alt="Imagem de Capa do Roteiro"
                                className="rounded-t-lg h-48 w-full object-cover"
                            />
                            <div className="flex flex-col p-5 gap-2 text-start">
                                <h3 className="font-medium text-2xl truncate">
                                    {etapa3.nome || 'Nome do roteiro'}
                                </h3>
                                <p className="font-regular text-base truncate">
                                    {etapa3.descricao || 'Descrição do roteiro'}
                                </p>
                            </div>
                        </div>

                        {/* Formulário */}
                        <form className="flex-1 flex flex-col gap-4 min-h-80 w-[450px]">
                            <Input
                                id="titulo"
                                type="text"
                                placeholder="Nome do Roteiro"
                                value={etapa3.nome}
                                onChange={(e) =>
                                    setAtributo(
                                        'etapa3',
                                        'nome',
                                        e.target.value,
                                    )
                                }
                                className="w-full text-xl bg-white border-solid border-[#120F3D]"
                            />

                            <Textarea
                                id="descricao"
                                placeholder="Descrição"
                                value={etapa3.descricao}
                                onChange={(e) =>
                                    setAtributo(
                                        'etapa3',
                                        'descricao',
                                        e.target.value,
                                    )
                                }
                                className="w-full flex-1 border-solid border-[#120F3D] bg-white resize-none rounded-md border px-3 py-2 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50"
                            />

                            <div className="flex items-center gap-2">
                                <Switch
                                    id="visibilidade"
                                    checked={
                                        etapa3.visibilidade ===
                                        Visibilidade.PUBLICO
                                    }
                                    onCheckedChange={(checked) =>
                                        setAtributo(
                                            'etapa3',
                                            'visibilidade',
                                            checked
                                                ? Visibilidade.PUBLICO
                                                : Visibilidade.PRIVADO,
                                        )
                                    }
                                />
                                <Label
                                    htmlFor="visibilidade"
                                    className="flex items-center gap-1"
                                >
                                    {etapa3.visibilidade ===
                                    Visibilidade.PUBLICO ? (
                                        <>
                                            <Eye /> Público
                                        </>
                                    ) : (
                                        <>
                                            <EyeOff /> Privado
                                        </>
                                    )}
                                </Label>
                            </div>
                        </form>
                    </div>

                    {/* Botões */}
                    <div className="flex gap-4 mt-4 w-full justify-end">
                        <DialogClose asChild>
                            <Button
                                type="button"
                                onClick={voltarParaEtapa2}
                                className="font-bold text-violet-600 text-sm bg-violet-100 border-solid border border-violet-600 hover:bg-white"
                            >
                                <CornerDownLeft /> Voltar
                            </Button>
                        </DialogClose>

                        <DialogClose asChild>
                            <Button
                                type="button"
                                onClick={voltarParaEtapa2}
                                className="font-bold text-red-600 text-sm bg-red-100 border-solid border border-red-600 hover:bg-white"
                            >
                                <X /> Cancelar
                            </Button>
                        </DialogClose>

                        <Button
                            type="button"
                            onClick={salvarRoteiro}
                            className="font-bold text-green-600 text-sm bg-green-100 border-solid border border-green-600 hover:bg-white"
                        >
                            <Check /> Salvar
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            <ModalSucesso
                open={modalSucessoAberto}
                onOpenChange={setModalSucessoAberto}
                onFinish={finalizarCriacaoRoteiro}
            />
        </>
    );
}
