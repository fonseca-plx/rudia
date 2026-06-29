'use client';

import ListaCards from '@/components/common/Card/ListaCards';
import { DadosCard } from '@/components/common/Card/type';
import DrawerBase from '@/components/common/Drawer/Drawer';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin } from 'lucide-react';
import { useViagensRudiero } from '@/hooks/useViagensRudiero';

interface ListaViagensProps {
    usuarioId: number;
}

export default function ListaViagens({ usuarioId }: ListaViagensProps) {
    const [viagemSelecionada, setViagemSelecionada] = useState<number | null>(
        null,
    );

    const { viagens, carregando, erro } = useViagensRudiero(usuarioId);

    const router = useRouter();

    if (carregando)
        return (
            <div className="flex justify-center items-center w-full">
                <Spinner className="size-10 text-amber-600" />
            </div>
        );

    const dadosCards = Array.isArray(viagens)
        ? (viagens?.map((viagem) => ({
              id: viagem.id,
              imagem: '/imagens/informativos/comunidade.png',
              nome: viagem.nome,
              preco: viagem.orcamento_total,
          })) satisfies DadosCard[] | undefined)
        : undefined;

    return (
        <>
            <section className="space-y-6 mb-20">
                <header className="flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-foreground text-xl font-black">
                        <MapPin className="size-6" /> Minhas Viagens
                    </h2>
                    <Button
                        onClick={() => router.replace('/viagem-personalizada')}
                        className="bg-amber-600 hover:bg-amber-700 cursor-pointer rounded-full"
                    >
                        Criar Viagem
                    </Button>
                </header>

                <ListaCards
                    dadosCards={dadosCards}
                    carregando={carregando}
                    onCardClick={setViagemSelecionada}
                    notFoundMessage="Nenhuma Viagem Encontrada"
                    erroMessage={erro}
                    className="flex justify-center md:justify-start flex-wrap gap-5"
                />
            </section>

            {viagemSelecionada && (
                <DrawerBase
                    type="VIAGEM"
                    open={!!viagemSelecionada}
                    viagemId={viagemSelecionada}
                    onClose={() => setViagemSelecionada(null)}
                />
            )}
        </>
    );
}
