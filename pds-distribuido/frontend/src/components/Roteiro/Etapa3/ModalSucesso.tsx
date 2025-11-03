'use client';

import React from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Check, House, PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";

interface ModalSucessoProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onFinish: () => void;
}

export default function ModalSucesso({ open, onOpenChange, onFinish }: ModalSucessoProps) {
    const router = useRouter();

    // Pré-carrega a página inicial
    React.useEffect(() => {
        router.prefetch('/');
    }, [router]);

    const irParaHome = async () => {
        onFinish();
        
        setTimeout(() => {
            router.push('/');
        }, 100);
    }

    const criarNovoRoteiro = () => {
        onFinish();
        window.location.reload();
    }

    const verRoteiro = () => {
        onFinish();
        window.location.reload();
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="gap-0">
                <DialogTitle className="text-green-600 mb-3.5">Roteiro salvo com sucesso!</DialogTitle>
                <DialogDescription className="mb-7">
                    Seu roteiro foi salvo com sucesso. para visualizá-lo, acesse seu perfil, ou clique no botão Ver Roteiro abaixo.
                </DialogDescription>
                <DialogFooter>
                    <Button 
                        size="default" 
                        variant="outline" 
                        className="hover:text-red-500 text-red-500 border-red-500 cursor-pointer"
                        onClickCapture={irParaHome}
                    >
                        <House/> Home
                    </Button>
                    <Button 
                        size="default" 
                        variant="outline" 
                        className="hover:text-amber-500 text-amber-500 border-amber-500 cursor-pointer"
                        onClickCapture={criarNovoRoteiro}
                    >
                        <PlusCircle/> Novo Roteiro
                    </Button>
                    <Button 
                        size="default" 
                        variant="outline" 
                        className="hover:text-green-500 text-green-500 border-green-500 cursor-pointer"
                        onClickCapture={verRoteiro}
                    >
                        <Check/> Ver Roteiro
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}