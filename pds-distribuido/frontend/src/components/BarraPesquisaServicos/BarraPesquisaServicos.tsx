'use client';

import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import './BarraPesquisaServicos.css';

export default function BarraPesquisaServicos() {
  return (
    <div className="barra-pesquisa-servicos flex items-center w-full max-w-lg mx-auto bg-white rounded-3xl shadow-sm border border-[#120F3D] px-4 py-1">
      <Search className="text-[#120F3D] mr-2" size={20} />
      <Input
        type="text"
        placeholder="Pesquise um serviço"
        className="flex-1 border-none focus:ring-0 focus:outline-none placeholder:text-gray-400 bg-transparent"
      />
    </div>
  );
}


// ! ------------------------------------------
// Está igual ao 'page.tsx'
// Trocar pelo código correto
// ! ------------------------------------------