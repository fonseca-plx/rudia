'use client';

import React from 'react';
import Image from 'next/image';

export default function Hero() {
    return (
        <div className="mx-auto w-full px-4 lg:px-12">
            <main className="mt-8 relative flex min-h-[650px] items-center justify-center overflow-hidden rounded-[28px]">
                <div className="absolute inset-0 -z-10">
                    <Image
                        src="/imagens/paisagem1.jpg"
                        alt="Paisagem litorânea do Rio Grande do Norte"
                        fill
                        priority
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                </div>

                <section className="flex flex-col items-center gap-3 pt-52 pb-36 text-center text-white">
                    <h1 className="text-[48px] md:text-5xl font-bold">
                        Preparado para a sua próxima viagem?
                    </h1>
                    <h2 className="text-[24px] font-medium md:text-2xl">
                        Crie uma viagem perfeita e inesquecível!
                        <br />
                        Comece nos dizendo o seu destino.
                    </h2>

                    <div className="mt-6">
                        <button className="rounded-2xl bg-amber-600 px-6 py-3 text-base font-medium text-primary-foreground shadow-lg transition cursor-pointer">
                            Criar sua proxima aventura
                        </button>
                    </div>
                </section>
            </main>
        </div>
    );
}
