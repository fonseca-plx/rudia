'use client';

import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function BarraPesquisaServicos() {
  return (
    <div className="flex items-center w-full max-w-lg mx-auto bg-white rounded-3xl shadow-sm border border-[#120F3D] px-4 h-auto transition-all duration-200 ease-in-out hover:shadow-sm hover:-translate-y-px">
      <Search className="text-[#120F3D] mr-2" size={20} />
      <Input
        type="text"
        placeholder="Buscar serviço"
        className="border-none focus-visible:ring-0 focus:outline-none placeholder:text-gray-400 bg-transparent"
      />
    </div>
  );
}
