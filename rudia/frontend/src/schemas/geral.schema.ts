// Apenas para Schemas que podem ser usados por mais de um modulo (Sem Especificidade)
import { z } from 'zod';

// Criação dos Schemas Zod
export const StatusTypeSchema = z.enum(['EA', 'AP', 'RP']);
export const StatusDisplaySchema = z.enum([
    'Em Análise',
    'Aprovada',
    'Reprovada',
]);

export const PropostaStatusSchema = z.object({
    status: StatusDisplaySchema,
    data_criacao: z.iso.datetime(),
    comentario_moderador: z.string().nullish(),
});

export const PaginatorSchema = z.object({
    page: z.number(),
    size: z.number(),
    total_pages: z.number(),
    total_items: z.number(),
    has_next: z.boolean(),
    has_previous: z.boolean(),
    next_page: z.number().nullish(),
    previous_page: z.number().nullish(),
});

// Exportações dos Tipos DTO
export type StatusTypeDTO = z.infer<typeof StatusTypeSchema>;
export type StatusDisplayDTO = z.infer<typeof StatusDisplaySchema>;

export type PropostaStatusDTO = z.infer<typeof PropostaStatusSchema>;

export type PaginatorDTO = z.infer<typeof PaginatorSchema>;
