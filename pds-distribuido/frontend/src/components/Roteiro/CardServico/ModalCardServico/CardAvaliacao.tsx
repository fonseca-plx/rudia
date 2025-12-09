import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Estrelas } from '@/lib/utils/estrelasAvaliacao';
import { Avaliacao } from '@/types/InterfacesRequisicao';

interface CardAvaliacaoProps {
    avaliacao: Avaliacao;
}

export default function CardAvaliacao({ avaliacao }: CardAvaliacaoProps) {
    return (
        <Card className="card w-[265px] h-[165px] ml-2.5 shrink-0 p-4 cursor-pointer gap-0 transition-transform duration-300 ease-in-out hover:-translate-y-1">
            <CardHeader className="flex items-center justify-start p-0 gap-2">
                <div className="flex items-center justify-center bg-zinc-300 w-6 h-6 rounded-full overflow-hidden"></div>
                <h2 className="text-sm">{avaliacao.rudiero.username}</h2>
            </CardHeader>
            <CardContent className="p-0 space-y-1 mt-3">
                <p className="text-[12px] h-18 overflow-hidden">
                    "{avaliacao.comentario}"
                </p>
                <div className="flex justify-end gap-0.5">
                    {Estrelas(avaliacao.nota)}
                </div>
            </CardContent>
        </Card>
    );
}
