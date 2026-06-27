'use client';

import Card from '@/components/common/Card/Card';
import { Spinner } from '@/components/ui/spinner';
import { DadosCard } from './type';

interface ListaCardsProps {
    dadosCards: DadosCard[] | undefined;
    carregando: boolean;
    estaSelecionado?: (id: number) => boolean;
    onCardClick: (id: number) => void;
    notFoundMessage: string;
    erroMessage: string | null;
    className?: string;
}

export default function ListaCards({
    dadosCards,
    carregando,
    estaSelecionado,
    onCardClick,
    notFoundMessage,
    erroMessage,
    className,
}: ListaCardsProps) {
    if (carregando) {
        return <Spinner className="text-amber-600 size-10 w-full" />;
    }

    if (erroMessage) {
        return (
            <p className="text-red-700 text-center text-2xl w-full">
                {erroMessage}
            </p>
        );
    }

    if (!dadosCards || dadosCards.length === 0) {
        return (
            <p className="text-muted-foreground text-center text-2xl w-full">
                {notFoundMessage}
            </p>
        );
    }

    return (
        <div className={className}>
            {dadosCards?.map((dadosCard) => {
                return (
                    <Card
                        key={dadosCard.id}
                        dados={dadosCard}
                        onClick={onCardClick}
                        selecionado={
                            estaSelecionado && estaSelecionado(dadosCard.id)
                        }
                    />
                );
            })}
        </div>
    );
}
