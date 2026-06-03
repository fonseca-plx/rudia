import { ContainerRudia } from '@/components/common/ContainerPadrao/ContainerRudia';
import React from 'react';
import Image from 'next/image';

export default function ViagensEmDestaque() {
    const trips = [
        {
            id: 1,
            title: 'Parrachos',
            description:
                'Parrachos do RN são recifes que na maré baixa viram piscinas naturais de água cristalina, perfeitas pra relaxar, nadar e curtir a vida marinha. Um dos passeios mais incríveis do litoral potiguar.',
            image: '/imagens/informativos/lazer.png',
        },
        {
            id: 2,
            title: 'Forte dos Reis Magos',
            description:
                'O Forte dos Reis Magos é um dos cartões-postais de Natal, com formato de estreela e vista incrível para o encontro do rio com o mar. Um passeio rápido e cheio de história no litoral potiguar.',
            image: '/imagens/informativos/lazer.png',
        },
    ];

    return (
        <ContainerRudia>
            <section className="w-full my-12 md:my-16 lg:my-28 font-sans">
                {/* Título da Seção */}
                <h2 className="text-3xl md:text-4xl font-bold text-black mb-6 tracking-tight">
                    Viagens em Destaque
                </h2>

                {/* Grid dos Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {trips.map((trip) => (
                        <div
                            key={trip.id}
                            className="relative overflow-hidden rounded-4xl aspect-16/10 md:aspect-video group cursor-pointer"
                        >
                            {/* Imagem de Fundo */}
                            <Image
                                src={trip.image}
                                alt={trip.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Gradiente Escuro para Legibilidade do Texto */}
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />

                            {/* Conteúdo do Card */}
                            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-white">
                                <h3 className="text-2xl md:text-3.5xl font-bold mb-2 tracking-wide">
                                    {trip.title}
                                </h3>
                                <p className="text-sm md:text-base font-light text-white/90 leading-relaxed max-w-[95%]">
                                    {trip.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </ContainerRudia>
    );
}
