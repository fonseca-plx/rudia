'use client';

import { Input } from '@/components/ui/input';

import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada/ContextoViagemPersonalizada';
import { Calendar } from 'lucide-react';
import { converterDias, formatarDias } from '@/lib/formatacao';

export default function CampoNumerico() {
    const { estado, atualizarAtributo } = useViagemPersonalizada();
    const { viagem } = estado;

    return (
        <div
            className={`bg-neutral-100 ${viagem.dias ? 'text-amber-600' : 'text-muted-foreground'} flex items-center px-4 rounded-md`}
        >
            <Calendar className="size-4 shrink-0" />

            <Input
                type="string"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Duração"
                className={`bg-transparent w-18 px-0 pl-2 text-sm border-none rounded-none shadow-none focus-visible:ring-0 focus:outline-none`}
                value={formatarDias(viagem.dias)}
                onChange={(e) =>
                    atualizarAtributo('dias', converterDias(e.target.value))
                }
            />
        </div>
    );
}
