'use client';

import { useRef } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface BarraPesquisaProps {
    placeholder?: string;
    value: string;
    onChange: (valor: string) => void;
    debounceMs?: number;
}

export const BarraPesquisa = ({
    placeholder,
    value,
    onChange,
    debounceMs = 1000,
}: BarraPesquisaProps) => {
    const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

    const handleChange = (valor: string) => {
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => onChange(valor), debounceMs);
    };

    return (
        <div className="relative flex items-center w-fit">
            <Search className="absolute text-muted-foreground size-5 left-2" />
            <Input
                type="text"
                placeholder={placeholder || 'Pesquise aqui...'}
                defaultValue={value}
                onChange={(e) => handleChange(e.target.value)}
                className="
                    border-indigo-950
                    w-sm md:w-md lg:w-lg h-10 pl-8 rounded-sm
                    focus-visible:outline-none focus-visible:ring-0 focus-visible:border-indigo-950
                "
            />
        </div>
    );
};
