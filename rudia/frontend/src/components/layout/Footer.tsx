import React, { useState } from "react";
import { ContainerRudia } from "../common/ContainerPadrao/ContainerRudia";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState<string>("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica para assinar a newsletter
    console.log("Inscrito com o e-mail:", email);
    setEmail("");
  };

  return (
    <footer className="w-full bg-white text-[#52665A] font-sans border-t border-gray-100">
      <ContainerRudia>
        {/* Seção Principal do Rodapé */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pt-20 pb-16">
          {/* Coluna 1: Marca e Redes Sociais */}
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-bold text-[#0B4628] tracking-tight">
              Rudiá
            </h2>
            <p className="text-sm text-[#52665A]/80 leading-relaxed max-w-[240px]">
              Curated discovery for the modern explorer.
            </p>
            {/* Ícones Sociais (SVGs representativos baseados na imagem) */}
            <div className="flex items-center gap-4 text-[#0B4628] mt-2">
              <a
                href="#"
                aria-label="Website global"
                className="hover:opacity-80 transition-opacity"
              >
                <svg
                  className="w-5 h-5 fill-none stroke-current"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Galeria de fotos"
                className="hover:opacity-80 transition-opacity"
              >
                <svg
                  className="w-5 h-5 fill-none stroke-current"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2v20M2 12h20M5.6 5.6l12.8 12.8M5.6 18.4L18.4 5.6" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Compartilhar"
                className="hover:opacity-80 transition-opacity"
              >
                <svg
                  className="w-5 h-5 fill-none stroke-current"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
                </svg>
              </a>
            </div>
          </div>

          {/* Coluna 2: Empresa */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold tracking-widest text-[#0B4628] uppercase">
              Empresa
            </h3>
            <ul className="flex flex-col gap-3 text-sm font-medium">
              <li>
                <a href="#" className="hover:text-[#0B4628] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0B4628] transition-colors">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0B4628] transition-colors">
                  Partner with Us
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Suporte */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold tracking-widest text-[#0B4628] uppercase">
              Suporte
            </h3>
            <ul className="flex flex-col gap-3 text-sm font-medium">
              <li>
                <a href="#" className="hover:text-[#0B4628] transition-colors">
                  Safety
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0B4628] transition-colors">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0B4628] transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Newsletter */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold tracking-widest text-[#0B4628] uppercase">
              Newsletter
            </h3>
            <p className="text-sm text-[#52665A]/80 leading-relaxed max-w-[260px]">
              Receba dicas exclusivas de roteiros inexplorados.
            </p>
            {/* Campo de Input simples combinando com a imagem */}
            <form onSubmit={handleSubscribe} className="w-full max-w-xs mt-1">
              <input
                type="email"
                placeholder="Seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full text-sm py-2 bg-transparent border-b border-gray-300 placeholder-gray-400 text-gray-800 focus:outline-none focus:border-[#0B4628] transition-colors"
              />
            </form>
          </div>
        </div>

        {/* Barra de Direitos Autorais Inferior */}
        <div className="border-t border-gray-100 py-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-medium text-[#52665A]/70">
          <p className="max-w-md leading-relaxed">
            © {new Date().getFullYear()} Rudiá Adventures. Curated discovery for
            the modern explorer.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#0B4628] transition-colors">
              Termos de Uso
            </a>
            <a href="#" className="hover:text-[#0B4628] transition-colors">
              Políticas
            </a>
          </div>
        </div>
      </ContainerRudia>
    </footer>
  );
};
