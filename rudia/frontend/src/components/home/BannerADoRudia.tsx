import Image from "next/image";
import Link from "next/link";
import { ContainerRudia } from "../common/ContainerPadrao/ContainerRudia";

export default function BannerADoRudia() {
  return (
    <ContainerRudia>
      <div className="my-12 md:my-16 lg:my-28 relative bg-[#FFE4CC] rounded-2xl overflow-hidden px-5 md:px-10 py-16 sm:py-18 lg:py-15 min-h-60 sm:min-h-[280px] lg:min-h-[316px] flex items-center">
        {/* A mais suave no mobile/tablet, normal no desktop */}
        <Image
          src="/imagens/AdoRudia.png"
          alt="A do Rudiá"
          width={390}
          height={390}
          className="
						block 
						absolute top-0 left-0 

						opacity-10
						sm:opacity-35
						lg:opacity-100

            sm:w-[330px] sm:h-auto 
            md:w-[375px] 
            lg:w-[270px] 
						transition-all
					"
        />

        <div
          className="
            grid grid-cols-1 
            lg:grid-cols-[1fr_2fr_1fr] 
            items-center gap-6 relative w-full
          "
        >
          {/* COLUNA 1 — espaço para o "A" */}
          <div className="hidden lg:flex"></div>

          {/* Texto central */}
          <div className="flex flex-col items-center text-center z-10">
            <h3 className="text-3xl sm:text-4xl font-semibold drop-shadow-md">
              Viaje da melhor forma!
            </h3>

            <p className="text-base sm:text-lg mt-3 max-w-md drop-shadow">
              Descubra destinos incríveis, planeje roteiros com facilidade e
              viva experiências inesquecíveis pelo Rio Grande do Norte.
            </p>
          </div>

          {/* Botão */}
          <div className="flex justify-center lg:justify-end items-center w-full">
            <Link
              href="#"
              className="
								bg-orange-500 text-white font-medium 
								px-5 py-3 
								rounded-xl shadow 
								hover:bg-orange-600 transition 
								w-full sm:w-full lg:w-auto
								text-center
								text-lg
							"
            >
              Cadastre-se
            </Link>
          </div>
        </div>
      </div>
    </ContainerRudia>
  );
}
