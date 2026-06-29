'use client';

import { Fragment } from 'react';
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from '@/components/ui/pagination';
import { PaginatorDTO } from '@/schemas/geral.schema';

interface PaginacaoServicosProps {
    paginador: PaginatorDTO;
    paginaAtual: number;
    onPageChange: (page: number) => void;
}

export default function PaginacaoServicos({
    paginador,
    paginaAtual,
    onPageChange,
}: PaginacaoServicosProps) {
    const { total_pages, has_previous, has_next } = paginador;

    const paginas = Array.from({ length: total_pages }, (_, i) => i + 1).filter(
        (p) => p === 1 || p === total_pages || Math.abs(p - paginaAtual) <= 1,
    );

    return (
        <Pagination>
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious
                        onClick={() => onPageChange(paginaAtual - 1)}
                        aria-disabled={!has_previous}
                        className={
                            !has_previous
                                ? 'pointer-events-none opacity-50'
                                : 'cursor-pointer'
                        }
                    />
                </PaginationItem>

                {paginas.map((pagina, index) => {
                    const anterior = paginas[index - 1];
                    const exibirEllipsis = anterior && pagina - anterior > 1;

                    return (
                        <Fragment key={pagina}>
                            {exibirEllipsis && (
                                <PaginationItem>
                                    <PaginationEllipsis />
                                </PaginationItem>
                            )}
                            <PaginationItem>
                                <PaginationLink
                                    isActive={pagina === paginaAtual}
                                    onClick={() => onPageChange(pagina)}
                                    className="cursor-pointer"
                                >
                                    {pagina}
                                </PaginationLink>
                            </PaginationItem>
                        </Fragment>
                    );
                })}

                <PaginationItem>
                    <PaginationNext
                        onClick={() => onPageChange(paginaAtual + 1)}
                        aria-disabled={!has_next}
                        className={
                            !has_next
                                ? 'pointer-events-none opacity-50'
                                : 'cursor-pointer'
                        }
                    />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    );
}
