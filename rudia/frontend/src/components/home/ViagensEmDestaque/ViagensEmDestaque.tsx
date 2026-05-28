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
            image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.musement.com%2Fcover%2F0094%2F85%2Fthumb_9384275_cover_header.jpeg&f=1&nofb=1&ipt=712bc664d8c13ad037bc345379837e5093534bb40b16492e639039119f5198d6',
        },
        {
            id: 2,
            title: 'Forte dos Reis Magos',
            description:
                'O Forte dos Reis Magos é um dos cartões-postais de Natal, com formato de estreela e vista incrível para o encontro do rio com o mar. Um passeio rápido e cheio de história no litoral potiguar.',
            image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Firp.cdn-website.com%2Fde8cdb00%2Fdms3rep%2Fmulti%2Fforte-dos-reis-magos---giovanni-2017dji_0129_1_48860543408_o-min.jpg&f=1&nofb=1&ipt=cea39d974afdcdd5d32a9dea2e627aaab87a2c22d55589b7549b590a4c8c3b0a',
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
