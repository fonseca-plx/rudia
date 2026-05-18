// RoteirosDaComunidade.tsx
import { Card, CardProps, LegacyCardProps } from "./Card";
import { ContainerRudia } from "./ContainerPadrao/ContainerRudia";

interface SessaoDeCardsProps {
  titulo?: string;
  cards?: Array<CardProps | LegacyCardProps>;
}

const defaultCards: CardProps[] = [
  {
    id: 1,
    title: "Praias de Natal",
    image: "/imagens/informativos/lazer.png",
    username: "Joao Silva",
    avatar: "https://i.pravatar.cc/150?u=joao",
  },
  {
    id: 2,
    title: "Comida de Rua em SP",
    image: "/imagens/informativos/alimentacao.png",
    username: "Maria Costa",
    avatar: "https://i.pravatar.cc/150?u=maria",
  },
  {
    id: 3,
    title: "Hospedagem em Foz",
    image: "/imagens/informativos/hospedagem.png",
    username: "Carlos Pereira",
    avatar: "https://i.pravatar.cc/150?u=carlos",
  },
  {
    id: 4,
    title: "Transporte no Rio",
    image: "/imagens/informativos/transporte.png",
    username: "Ana Souza",
    avatar: "https://i.pravatar.cc/150?u=ana",
  },
  {
    id: 5,
    title: "Passeio em Curitiba",
    image: "/imagens/informativos/lazer.png",
    username: "Pedro Martins",
    avatar: "https://i.pravatar.cc/150?u=pedro",
  },
  {
    id: 6,
    title: "Sabores da Bahia",
    image: "/imagens/informativos/alimentacao.png",
    username: "Juliana Lima",
    avatar: "https://i.pravatar.cc/150?u=juliana",
  },
  {
    id: 7,
    title: "Descanso em Minas",
    image: "/imagens/informativos/hospedagem.png",
    username: "Lucas Fernandes",
    avatar: "https://i.pravatar.cc/150?u=lucas",
  },
  {
    id: 8,
    title: "Aventura na Amazonia",
    image: "/imagens/informativos/transporte.png",
    username: "Beatriz Alves",
    avatar: "https://i.pravatar.cc/150?u=beatriz",
  },
];

export const SessaoDeCards = ({ titulo, cards }: SessaoDeCardsProps) => {
  const resolvedCards = cards && cards.length > 0 ? cards : defaultCards;

  return (
    <div className="w-full my-12 md:my-16 lg:my-28 font-sans">
      <ContainerRudia>
        {titulo && (
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 tracking-tight">
            {titulo}
          </h2>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {resolvedCards.map((card, index) => (
            <Card
              key={"title" in card ? card.id : (card.id ?? index)}
              {...card}
            />
          ))}
        </div>
      </ContainerRudia>
    </div>
  );
};

export default SessaoDeCards;
