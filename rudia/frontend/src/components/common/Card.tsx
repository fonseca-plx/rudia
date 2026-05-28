// Card.tsx
import { useState, type MouseEvent } from "react";
import Image from "next/image";

export interface CardProps {
  id: number;
  title: string;
  username: string;
  image: string;
  avatar: string;
}

export interface LegacyCardProps {
  id?: number;
  titulo: string;
  imagem: string;
  usuario: {
    nome: string;
    avatar: string;
  };
  curtidas?: number;
}

type UnifiedCardProps = CardProps | LegacyCardProps;

const normalizeCard = (props: UnifiedCardProps) => {
  if ("title" in props) {
    return props;
  }

  return {
    id: props.id ?? 0,
    title: props.titulo,
    username: props.usuario.nome,
    image: props.imagem,
    avatar: props.usuario.avatar,
  };
};

export const Card = (props: UnifiedCardProps) => {
  const { title, username, image, avatar } = normalizeCard(props);
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsFavorite((prev) => !prev);
  };

  return (
    <div className="flex flex-col group cursor-pointer">
      <div className="relative w-full aspect-[4/3] rounded-[1.5rem] overflow-hidden mb-4 shadow-sm">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          style={{ borderRadius: '1.5rem' }}
        />

        <button
          onClick={toggleFavorite}
          className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md transition-transform active:scale-95 hover:bg-gray-50"
          aria-label="Favoritar roteiro"
        >
          <svg
            className={`w-5 h-5 transition-colors duration-200 ${
              isFavorite
                ? "fill-red-500 stroke-red-500"
                : "fill-none stroke-gray-600"
            }`}
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>
      </div>

      <div className="flex flex-col px-1">
        <h3 className="text-xl font-bold text-black mb-2 tracking-tight line-clamp-1">
          {title}
        </h3>

        <div className="flex items-center gap-2">
          <Image
            src={avatar}
            alt={username}
            width={24}
            height={24}
            className="w-6 h-6 rounded-full object-cover"
          />
          <span className="text-sm font-semibold text-gray-800">
            {username}
          </span>
        </div>
      </div>
    </div>
  );
};
