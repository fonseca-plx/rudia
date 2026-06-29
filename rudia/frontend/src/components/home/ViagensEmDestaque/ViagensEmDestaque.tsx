import { ContainerRudia } from "@/components/common/ContainerPadrao/ContainerRudia";
import React, { useState } from "react";
import Image from "next/image";
import { useServicos } from "@/hooks/useServicos";
import { Spinner } from "@/components/ui/spinner";
import DrawerBase from "@/components/common/Drawer/Drawer";

export default function ServicosEmDestaque() {
  const [servicoSelecionado, setServicoSelecionado] = useState<number | null>(
    null,
  );
  const { servicos, carregando, erro } = useServicos({ page: 1, size: 2 });

  if (carregando) {
    return (
      <ContainerRudia>
        <div className="flex justify-center items-center w-full my-12 md:my-16 lg:my-28">
          <Spinner className="text-amber-600 size-10" />
        </div>
      </ContainerRudia>
    );
  }

  if (erro) {
    return (
      <ContainerRudia>
        <p className="text-red-700 text-center text-2xl w-full my-12 md:my-16 lg:my-28">
          Erro ao carregar serviços
        </p>
      </ContainerRudia>
    );
  }

  const servicosEmDestaque = servicos?.servicos || [];

  if (servicosEmDestaque.length === 0) {
    return (
      <ContainerRudia>
        <p className="text-muted-foreground text-center text-2xl w-full my-12 md:my-16 lg:my-28">
          Nenhum serviço encontrado
        </p>
      </ContainerRudia>
    );
  }

  return (
    <>
      <ContainerRudia>
        <section className="w-full my-12 md:my-16 lg:my-28 font-sans">
          {/* Título da Seção */}
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6 tracking-tight">
            Serviços em Destaque
          </h2>

          {/* Grid dos Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {servicosEmDestaque.map((servico) => (
              // Card do Serviço
              <div
                key={servico.id}
                className="relative overflow-hidden rounded-4xl aspect-16/10 md:aspect-video group cursor-pointer"
                onClick={() => setServicoSelecionado(servico.id)}
              >
                {/* Imagem de Fundo */}
                <Image
                  src={
                    servico.imagem_capa_url || "/imagens/default-service.png"
                  }
                  alt={servico.nome}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Gradiente Escuro para Legibilidade do Texto */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />

                {/* Conteúdo do Card */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-white">
                  <h3 className="text-2xl md:text-3.5xl font-bold mb-2 tracking-wide">
                    {servico.nome}
                  </h3>
                  <p className="text-sm md:text-base font-light text-white/90 leading-relaxed max-w-[95%]">
                    {servico.descricao}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ContainerRudia>

      {servicoSelecionado && (
        <DrawerBase
          type="SERVICO"
          open={!!servicoSelecionado}
          servicoId={servicoSelecionado}
          onClose={() => setServicoSelecionado(null)}
        />
      )}
    </>
  );
}
