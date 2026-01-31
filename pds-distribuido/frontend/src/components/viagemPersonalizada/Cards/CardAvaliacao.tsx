
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { EstrelasAvaliacao } from '@/components/common/EstrelasAvaliacao/EstrelasAvaliacao';

import { AvaliacaoServico } from '@/types/geral';

interface CardAvaliacaoProps {
    avaliacao: AvaliacaoServico;
}

export default function CardAvaliacao({ avaliacao }: CardAvaliacaoProps) {
    return (
        <Card className="w-56 h-32 shrink-0 p-4 cursor-pointer gap-0 hover:-translate-y-1">
            <CardHeader className="flex items-center justify-start p-0 gap-2">
                <div className="flex items-center justify-center bg-zinc-300 w-6 h-6 rounded-full overflow-hidden"></div>
                <h2 className="text-sm">{avaliacao.rudiero.username}</h2>
            </CardHeader>
            <CardContent className="p-0 space-y-1 mt-3">
                <p className="text-xs h-12 overflow-auto">
                    "{avaliacao.comentario}"
                </p>
                <div className="flex justify-end gap-0.5">
                    {EstrelasAvaliacao(Number(avaliacao.nota))}
                </div>
            </CardContent>
        </Card>
    )
}