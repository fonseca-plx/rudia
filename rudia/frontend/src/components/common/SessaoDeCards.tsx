// SessaoDeCards.tsx
import { useState } from "react";
import { useServicos } from "@/hooks/useServicos";
import ListaCards from "./Card/ListaCards";
import { ContainerRudia } from "./ContainerPadrao/ContainerRudia";
import { DadosCard } from "./Card/type";
import DrawerBase from "./Drawer/Drawer";

export const SessaoDeCards = ({ titulo }: { titulo: string }) => {
  const [servicoSelecionado, setServicoSelecionado] = useState<number | null>(
    null,
  );
  const { servicos, carregando, erro } = useServicos({ page: 1, size: 6 });

  const dadosCards = servicos?.servicos
    ? (servicos.servicos.map((servico) => ({
        id: servico.id,
        imagem: servico.imagem_capa_url || "/imagens/default-service.png",
        nome: servico.nome,
        preco: servico.preco_medio,
      })) satisfies DadosCard[] | undefined)
    : undefined;

  return (
    <>
      <div className="w-full my-12 md:my-16 lg:my-28 font-sans">
        <ContainerRudia>
          {titulo && (
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 tracking-tight">
              {titulo}
            </h2>
          )}
          <ListaCards
            dadosCards={dadosCards}
            carregando={carregando}
            onCardClick={setServicoSelecionado}
            notFoundMessage="Nenhum serviço encontrado"
            erroMessage={erro}
            className="flex justify-center md:justify-start flex-wrap gap-5"
          />
        </ContainerRudia>
      </div>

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
};

export default SessaoDeCards;
