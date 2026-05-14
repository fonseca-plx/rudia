import { Check } from 'lucide-react';

export const SESSION_STORAGE_TOAST_KEY = 'rudia-toast';

export type ToastKey = {
    title: string;
    texto: string;
    icone: React.ReactNode;
    type: 'info' | 'success' | 'error' | 'warning';
};

export const COLORS: Record<
    string,
    { backgroundColor: string; textColor: string }
> = {
    info: {
        backgroundColor: 'bg-blue-50',
        textColor: 'text-blue-700',
    },
    success: {
        backgroundColor: 'bg-green-50',
        textColor: 'text-green-700',
    },
    error: {
        backgroundColor: 'bg-red-50',
        textColor: 'text-red-700',
    },
    warning: {
        backgroundColor: 'bg-yellow-50',
        textColor: 'text-amber-700',
    },
};

export const TOASTS: Record<string, ToastKey> = {
    'viagem-salva': {
        title: 'Viagem Salva!',
        texto: 'Sua viagem foi salva em seu perfil.',
        icone: <Check className="w-6 h-6" />,
        type: 'success',
    },
};

