import { ReactNode } from 'react';
import { Check, X } from 'lucide-react';

interface CaixaMensagemProps {
    mensagens: string[];
    status: 'SUCESSO' | 'ERRO';
}

export default function CaixaMensagem({
    mensagens,
    status,
}: CaixaMensagemProps) {
    if (mensagens.length === 0) return null;

    const formatoMensagem: Record<
        'SUCESSO' | 'ERRO',
        { icone: ReactNode; estilo: string }
    > = {
        SUCESSO: {
            icone: <Check className="size-7 h-full" />,
            estilo: 'text-green-700 border-red-700 border-2',
        },
        ERRO: {
            icone: <X className="size-7" />,
            estilo: 'text-red-700 border-red-700 border-2',
        },
    };

    return (
        <div
            className={`
                ${formatoMensagem[status].estilo}
                flex justify-center items-center gap-2 
                m-auto mt-4 p-2
                rounded-md
            `}
        >
            {formatoMensagem[status].icone}
            <div className="flex flex-col">
                {mensagens.map((mensagem, index) => (
                    <p key={index}>{mensagem}</p>
                ))}
            </div>
        </div>
    );
}
