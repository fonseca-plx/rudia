'use client';

import AreaFiltros from './AssetsServico/AreaFiltros';
import ModalCardServico from './ModalServico/ModalCardServico';
import PaginacaoServicos from './AssetsServico/Paginator';
import { useViagemPersonalizada } from '@/contexts/ContextoViagemPersonalizada';
import { useServicosPorCategoria } from '@/hooks/useServicosPorCategoria';
import { useSelecaoServicosViagem } from '@/hooks/useSelecaoServicosViagem';
import { HEADER_CONTEUDO_SERVICO } from './EtapaServicoUtils';
import { useState } from 'react';
import ListaCards from '@/components/common/Card/ListaCards';
import { DadosCard } from '@/components/common/Card/type';

export default function EtapaCategoriaServico() {
    const [servicoSelecionado, setServicoSelecionado] = useState<number | null>(
        null,
    );

    const {
        state: { etapa, viagem, filtrosServico },
        setPaginacao,
    } = useViagemPersonalizada();

    const { cidade_destino, viajantes_adultos, viajantes_criancas } = viagem;
    const { titulo, placeholder, categoria } = HEADER_CONTEUDO_SERVICO[etapa];
    const { search, ordenacao, paginacao } = filtrosServico;

    const {
        servicos,
        carregando: carregandoServicos,
        erro,
    } = useServicosPorCategoria({
        categoria,
        destino: cidade_destino ?? 0,
        viajantes: viajantes_adultos + viajantes_criancas,
        search,
        ordenacao,
        paginacao,
    });

    const { estaSelecionado } = useSelecaoServicosViagem(categoria);

    const paginador = servicos?.paginacao;

    const dadosCards = servicos?.servicos.map((servico) => ({
        id: servico.id,
        imagem: servico.imagem_capa_url,
        nome: servico.nome,
        preco: servico.preco_medio,
        avaliacao: servico.avaliacao_geral,
    })) satisfies DadosCard[] | undefined;

    return (
        <div className="flex flex-col mt-10 space-y-6">
            <h1 className="text-xl text-center">{titulo}</h1>

            <AreaFiltros placeholder={placeholder} />

            <ListaCards
                dadosCards={dadosCards}
                carregando={carregandoServicos}
                estaSelecionado={estaSelecionado}
                onCardClick={setServicoSelecionado}
                notFoundMessage="Nenhum Serviço Encontrado"
                erroMessage={erro}
                className="flex flex-wrap items-start w-[220px] md:w-[460px] lg:w-[700px] h-fit m-auto my-8 gap-5"
            />

            {paginador && paginador.total_pages > 1 && (
                <PaginacaoServicos
                    paginador={paginador}
                    paginaAtual={paginacao.page}
                    onPageChange={(page: number) => setPaginacao({ page })}
                />
            )}

            <ModalCardServico
                servicoId={servicoSelecionado}
                onClose={() => setServicoSelecionado(null)}
            />
        </div>
    );
}
