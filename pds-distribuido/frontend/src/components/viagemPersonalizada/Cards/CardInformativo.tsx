'use client';

import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface CardInformativoProps {
    titulo: string;
    descricao: string;
}

export default function CardInformativo({ titulo, descricao }: CardInformativoProps) {
    return (
        <Card className="
            w-[220px] h-[300px] p-0 gap-0 rounded-sm overflow-hidden cursor-default
            focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary
        ">
            <div className="bg-muted-foreground flex justify-center items-center w-[220px] h-[180px]">
                {/* Imagem representativa do card */}
            </div>
            <CardHeader className="mt-4 px-4 h-8">
                <h1 className="text-xl text-foreground font-bold">{titulo}</h1>
            </CardHeader>
            <CardContent className="py-0 px-4">
                <p className="text-xs text-muted-foreground">{descricao}</p>
            </CardContent>
        </Card>
    )
}