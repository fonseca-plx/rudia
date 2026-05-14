'use client';

import { useEffect, useState } from 'react';
import { COLORS, SESSION_STORAGE_TOAST_KEY, ToastKey } from './utils';

interface ToastProps {
    config: ToastKey;
}

export default function Toast({ config }: ToastProps) {
    const [toastAtivo, setToastAtivo] = useState<ToastKey | null>(null);
    const { backgroundColor, textColor } = COLORS[config.type];

    useEffect(() => {
        setToastAtivo(config);
    }, [config]);

    // Manter o toast ativo por 5 segundos
    useEffect(() => {
        if (!toastAtivo) return;

        const timeoutId = setTimeout(() => {
            setToastAtivo(null);
        }, 5000);

        return () => clearTimeout(timeoutId);
    }, [toastAtivo]);

    if (!toastAtivo) return null;

    return (
        <div className="bg-white flex items-center justify-center gap-2 w-fit pl-2 pr-6 py-2 shadow-lg rounded-full fixed transform -translate-x-1/2 left-1/2 top-4 z-50">
            <div className={`${backgroundColor} ${textColor} p-2 rounded-full`}>
                {toastAtivo.icone}
            </div>
            <div>
                <h2 className="text-sm font-semibold">{toastAtivo.title}</h2>
                <p className={`${textColor} text-sm font-semibold`}>
                    {toastAtivo.texto}
                </p>
            </div>
        </div>
    );
}
