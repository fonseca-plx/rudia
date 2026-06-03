import { ContainerRudia } from '@/components/common/ContainerPadrao/ContainerRudia';
import React from 'react';
import Image from 'next/image';

export default function ComoFunciona() {
    const steps = [
        {
            number: '01',
            title: 'Escolha seu destino',
            description:
                'Escolha para onde você quer viajar no Rio Grande do Norte e comece a planejar sua experiência',
            bgColor: 'bg-[#3B28B3]', // Roxo/Azul escuro
        },
        {
            number: '02',
            title: 'Defina seu estilo',
            description:
                'Informe suas preferências, duração da viagem e perfil para personalizar o roteiro ideal',
            bgColor: 'bg-[#146331]', // Verde
        },
        {
            number: '03',
            title: 'Selecione experiências',
            description:
                'Escolha hospedagens, passeios e serviços que combinam com o seu estilo de viagem',
            bgColor: 'bg-[#E07000]', // Laranja
        },
        {
            number: '04',
            title: 'Receba seu roteiro',
            description:
                'Visualize um roteiro completo, organizado e pronto para você aproveitar sem preocupações',
            bgColor: 'bg-[#033E26]', // Verde escuro
        },
    ];

    return (
        // Div externa do fundo branco
        <div className="w-full bg-white py-16 font-sans text-black">
            <ContainerRudia>
                {/* Título Centralizado */}
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 tracking-tight">
                    Como Funciona?
                </h2>

                {/* Layout em Grid: duas colunas a partir do md */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 px-2 items-center">
                    {/* Coluna da Esquerda: Passos e Botão */}
                    <div className="flex flex-col gap-8 max-w-lg">
                        {steps.map((step) => (
                            <div
                                key={step.number}
                                className="flex flex-col gap-1"
                            >
                                {/* Badge com o número */}
                                <div
                                    className={`w-10 h-6 flex items-center justify-center rounded-md text-white text-xs font-bold ${step.bgColor}`}
                                >
                                    {step.number}
                                </div>
                                {/* Título do Passo */}
                                <h3 className="text-xl font-bold text-gray-900 mt-1">
                                    {step.title}
                                </h3>
                                {/* Descrição */}
                                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        ))}

                        {/* Botão Criar Roteiro */}
                        <button className="w-fit mt-4 flex items-center gap-2 bg-[#E07000] hover:bg-[#c96400] text-white font-bold px-6 py-3 rounded-full transition-colors group">
                            Criar Roteiro
                            <svg
                                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                />
                            </svg>
                        </button>
                    </div>

                    {/* Coluna da Direita: Imagem com Cards Sobrepostos */}
                    <div className="relative w-full max-w-md mx-auto lg:max-w-none flex justify-center lg:justify-end">
                        {/* Container da Imagem Principal */}
                        <div className="relative w-[85%] aspect-3/4 rounded-3xl overflow-hidden shadow-sm">
                            <Image
                                src="/imagens/informativos/lazer.png"
                                alt="Dunas e lagoas"
                                fill
                                className="object-cover"
                                style={{ borderRadius: '1.5rem' }}
                            />
                        </div>

                        {/* Card Flutuante 1 (Superior Esquerdo) */}
                        <div className="absolute top-[15%] left-0 bg-white/95 backdrop-blur-sm rounded-full py-2 px-4 flex items-center gap-3 shadow-lg border border-gray-100/50 animate-fade-in">
                            <Image
                                src="/imagens/avatar_padrao/avatar_rudiero_m.png"
                                alt="Carlos Pereira"
                                width={40}
                                height={40}
                                className="w-10 h-10 rounded-full object-cover"
                            />
                            <div className="flex flex-col pr-2">
                                <span className="text-sm font-semibold text-gray-800">
                                    Carlos Pereira
                                </span>
                                <span className="text-xs text-gray-400 flex items-center gap-1">
                                    ⭐ 4.5
                                </span>
                            </div>
                        </div>

                        {/* Card Flutuante 2 (Centro Direito) */}
                        <div className="absolute top-[45%] right-0 lg:-right-4 bg-white/95 backdrop-blur-sm rounded-full py-2 px-4 flex items-center gap-3 shadow-lg border border-gray-100/50">
                            <Image
                                src="/imagens/avatar_padrao/avatar_rudiero_f.png"
                                alt="Ana Souza"
                                width={40}
                                height={40}
                                className="w-10 h-10 rounded-full object-cover"
                            />
                            <div className="flex flex-col pr-2">
                                <span className="text-sm font-semibold text-gray-800">
                                    Ana Souza
                                </span>
                                <span className="text-xs text-gray-400 flex items-center gap-1">
                                    ⭐ 4.5
                                </span>
                            </div>
                        </div>

                        {/* Card Flutuante 3 (Inferior Esquerdo) */}
                        <div className="absolute bottom-[10%] left-[5%] bg-white/95 backdrop-blur-sm rounded-full py-2 px-4 flex items-center gap-3 shadow-lg border border-gray-100/50">
                            <Image
                                src="/imagens/avatar_padrao/avatar_rudiero_m.png"
                                alt="Lucas Fernandes"
                                width={40}
                                height={40}
                                className="w-10 h-10 rounded-full object-cover"
                            />
                            <div className="flex flex-col pr-2">
                                <span className="text-sm font-semibold text-gray-800">
                                    Lucas Fernandes
                                </span>
                                <span className="text-xs text-gray-400 flex items-center gap-1">
                                    ⭐ 4.5
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </ContainerRudia>
        </div>
    );
}
