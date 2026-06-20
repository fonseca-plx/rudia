'use client';

import { ReactNode } from 'react';

interface DadoViagemProps {
    icone: ReactNode;
    label: string;
    valor: string;
}

export default function DadoViagem({ icone, label, valor }: DadoViagemProps) {
    return (
        <div className="flex items-center gap-2">
            {icone}
            <span>
                <h4 className="text-muted-foreground text-xs font-bold tracking-wider">
                    {label}
                </h4>
                <p className="text-xs font-bold">{valor}</p>
            </span>
        </div>
    );
}
