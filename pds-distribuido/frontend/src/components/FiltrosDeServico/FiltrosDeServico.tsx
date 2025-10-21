"use client";

import React, { useRef } from "react";

const itens = [
  { key: "destino", icon: "/location-icon.svg", alt: "ícone para destino", label: "Destino", hover: "hover:bg-cyan-100 hover:text-white" },
  { key: "checkin", icon: "/check-in-icon.svg", alt: "ícone para check-in", label: "Check-in", hover: "hover:bg-red-100 hover:text-white" },
  { key: "checkout", icon: "/check-out-icon.svg", alt: "ícone para check-out", label: "Check-out", hover: "hover:bg-green-100 hover:text-white" },
  { key: "viajantes", icon: "/users-icon.svg", alt: "ícone para viajantes", label: "Viajantes", hover: "hover:bg-orange-100 hover:text-white" },
  { key: "filtros", icon: "/filter-icon.svg", alt: "ícone para filtros", label: "Filtros", hover: "hover:bg-yellow-100 hover:text-black" },
  { key: "buscar", icon: "/users-icon.svg", alt: "ícone para buscar", label: "Buscar", hover: "hover:bg-blue-100 hover:text-white" }
];

const FiltrosDeServico = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    isDownRef.current = true;
    startXRef.current = e.clientX;
    scrollLeftRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
    el.classList.add("cursor-grabbing");
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDownRef.current || !containerRef.current) return;
    e.preventDefault();
    const el = containerRef.current;
    const x = e.clientX;
    const dx = x - startXRef.current;
    el.scrollLeft = scrollLeftRef.current - dx;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (el) {
      try {
        el.releasePointerCapture(e.pointerId);
      } catch (err) {
        // ignore
      }
      el.classList.remove("cursor-grabbing");
    }
    isDownRef.current = false;
  };

  return (
    <div className="flex items-center  justify-center p-2 md:p-6">
      <div className="w-full max-w-4xl">
        <div
          ref={containerRef}
          className="flex gap-2 items-center font-mono text-xs border-solid border-2 border-gray-400 inset-shadow-sm p-1 rounded-lg shadow-lg overflow-x-auto no-scrollbar select-none cursor-grab"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="toolbar"
          aria-label="Filtros de serviço"
          style={{ touchAction: "pan-y" }}
        >
          {itens.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-label={item.label}
              className={`flex-shrink-0 min-w-[calc(100%/4.5)] flex items-center justify-center gap-2 bg-gray-100 ${item.hover} rounded-lg p-2 transition-all duration-300 h-10`}
            >
              <img src={item.icon} alt={item.alt} className="w-4 h-4" />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-end p-2 gap-3 md:flex-row">
        <button type="button" aria-label="Limpar filtros">
          <img src="/cancel-icon.svg" alt="ícone de cancelar filtragem" className="w-6 h-6 cursor-pointer" />
        </button>
        <button type="button" aria-label="Ordenar resultados">
          <img src="/order-icon.svg" alt="ícone de ordenar filtragem" className="w-6 h-6 cursor-pointer" />
        </button>
      </div>
    </div>
  );
};

export default FiltrosDeServico;