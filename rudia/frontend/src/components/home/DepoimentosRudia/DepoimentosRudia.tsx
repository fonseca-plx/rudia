import React from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ContainerRudia } from "@/components/common/ContainerPadrao/ContainerRudia";

// Interface para tipagem dos depoimentos
interface Testimonial {
  id: number;
  stars: number;
  text: string;
  author: string;
  destination: string;
}

export default function DepoimentosRudia() {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      stars: 5,
      text: '"A experiência no Jalapão superou todas as expectativas. O guia era local e conhecia cada fervedouro escondido. Segurança impecável."',
      author: "Ricardo S.",
      destination: "Viajou para Jalapão, 2024",
    },
    {
      id: 2,
      stars: 5,
      text: '"Rudiá transformou minha forma de viajar. Os roteiros da comunidade me levaram a lugares que nunca encontraria no Google Maps."',
      author: "Beatriz M.",
      destination: "Viajou para Alter do Chão, 2023",
    },
    {
      id: 3,
      stars: 5,
      text: '"A facilidade de encaixar as experiências e o suporte local foram nota dez. Próxima parada já está sendo planejada por aqui!"',
      author: "Juaun Vitu",
      destination: "Viajou para São Miguel do Gostoso, 2025",
    },
  ];

  return (
    // Seção externa com a cor de fundo verde escura idêntica à imagem
    <section className="w-full bg-[#1A5C32] py-20 text-white font-sans overflow-hidden">
      <ContainerRudia>
        {/* Componente base do Carrossel do Shadcn configurado com alinhamento inicial */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 items-center">
            {/* Coluna da Esquerda: Textos institucionais e as Setas do Shadcn */}
            <div className="flex flex-col justify-center h-full pr-4">
              <h2 className="text-4xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6 tracking-tight max-w-sm">
                O que nossos rudieros estão dizendo
              </h2>

              <p className="text-white/60 text-sm md:text-sm lg:text-base font-light leading-relaxed mb-8 max-w-xs">
                Mais de 1 Bilhão de viagens realizadas com 1000% de satisfação
                garantida.
              </p>

              {/* Container customizado para posicionar as setas do Shadcn lado a lado */}
              <div className="relative flex gap-3 h-12 w-28">
                <CarouselPrevious className="static translate-y-0 w-12 h-12 border border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white transition-colors" />
                <CarouselNext className="static translate-y-0 w-12 h-12 border border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white transition-colors" />
              </div>
            </div>

            {/* Coluna da Direita (Ocupa 2 espaços no grid no desktop): O Conteúdo do Carrossel */}
            <div className="md:col-span-1 lg:col-span-2 w-full">
              <CarouselContent className="-ml-4">
                {testimonials.map((item) => (
                  // basis-full em mobile (1 card por tela) e basis-[48%] em telas maiores (mostrando o início do próximo card)
                  <CarouselItem
                    key={item.id}
                    className="pl-4 md:basis-full lg:basis-[49%] shrink-0"
                  >
                    {/* Estrutura interna do Card de Comentário */}
                    <div className="bg-[#1F6639] border border-white/5 rounded-3xl p-8 h-80 flex flex-col justify-between shadow-lg">
                      {/* Estrelas e Texto do Depoimento */}
                      <div>
                        {/* Renderizador de Estrelas Laranja */}
                        <div className="flex gap-1 mb-6 text-[#E07000]">
                          {Array.from({ length: item.stars }).map(
                            (_, index) => (
                              <svg
                                key={index}
                                className="w-5 h-5 fill-current"
                                viewBox="0 0 24 24"
                              >
                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                              </svg>
                            ),
                          )}
                        </div>

                        <p className="text-base md:text-lg font-light italic leading-relaxed text-white/90 line-clamp-5">
                          {item.text}
                        </p>
                      </div>

                      {/* Informações do Autor / Avatar */}
                      <div className="flex items-center gap-4 mt-4">
                        {/* Avatar do Autor usando círculos coloridos simulando os placeholders da imagem */}
                        <div className="w-12 h-12 rounded-full bg-[#FBC093] shrink-0" />

                        <div className="flex flex-col">
                          <span className="font-semibold text-base text-white">
                            {item.author}
                          </span>
                          <span className="text-xs text-white/50">
                            {item.destination}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </div>
          </div>
        </Carousel>
      </ContainerRudia>
    </section>
  );
}
