import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';
import { MensagensGerais } from '@/types/geral';

interface CaixaMensagensProps {
    mensagens: MensagensGerais;
}

export default function CaixaMensagens({ mensagens }: CaixaMensagensProps) {
    return (
        <div
            className={cn(
                mensagens.sucesso ? 'text-green-700' : 'text-red-700',
                'flex justify-center items-center gap-2',
            )}
        >
            {mensagens.sucesso ? (
                <Check className="w-5 h-5" />
            ) : (
                <X className="w-5 h-5" />
            )}
            <div className="text-sm space-y-1">
                {mensagens.sucesso ? (
                    <p>{Object.values(mensagens.mensagens)[0][0]}</p>
                ) : (
                    Object.entries(mensagens.mensagens).map(
                        ([general, msgs], i) =>
                            msgs.map((msg, j) => (
                                <p key={`${i}-${j}`}>{msg}</p>
                            )),
                    )
                )}
            </div>
        </div>
    );
}