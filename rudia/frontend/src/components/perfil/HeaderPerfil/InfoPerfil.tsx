'use client';

interface InfoPerfilProps {
    nome?: string | null;
    username?: string | null;
}

export function InfoPerfil({ nome, username }: InfoPerfilProps) {
    return (
        <div className="min-w-0">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 truncate">
                {nome ?? ''}
            </h1>
            <span className="text-muted-foreground text-sm block">
                @{username ?? ''}
            </span>
        </div>
    );
}
