'use client';

import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada';
import { formatarPreco } from '@/lib/formatacao';

export default function OrcamentoViagem() {
    const {
        state: { valor_total },
    } = useViagemPersonalizada();

    return (
        <div className="flex items-center gap-1.5">
            <p className="text-muted-foreground text-sm">
                Orçamento necessário
            </p>
            <span className="text-indigo-950 text-sm">
                {formatarPreco(valor_total)}
            </span>
        </div>
    );
}
