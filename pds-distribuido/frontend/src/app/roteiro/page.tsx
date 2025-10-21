import BarraPesquisaServicos from '@/components/BarraPesquisaServicos/BarraPesquisaServicos';
export default function Roteiro() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-2xl font-semibold mb-4"></h1>
      <BarraPesquisaServicos />
    </main>
  );
}