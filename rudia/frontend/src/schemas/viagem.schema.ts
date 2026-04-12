import { z } from 'zod';
import { ServicoCompletoSchema } from './servico.schema';
import { UsuarioSchema } from './autenticacao.schema';
import { VisibilidadeTypeSchema } from './geral.schema';
import { CidadeParcialSchema } from './cidade-estado.schema';

// Schema Zod para Requisições
export const CriarViagemResponseDTO = z.object({});

// Schema Zod para Respostas
export const ServicoViagemSchema = ServicoCompletoSchema.pick({
    id: true,
    nome: true,
    categoria: true,
    preco_medio: true,
    imagem_capa_url: true,
}).extend({
    parceiro: UsuarioSchema.pick({ id: true, username: true }),
});

export const ServicosViagemSchema = z.object({
    hospedagem: ServicoViagemSchema,
    transporte: ServicoViagemSchema,
    alimentacao: ServicoViagemSchema.array(),
    lazer: ServicoViagemSchema.array(),
});

export const ViagemSchema = z.object({
    id: z.number(),
    nome: z.string(),
    descricao: z.string(),
    dias: z.number(),
    orcamento_total: z.number(),
    viajantes_adultos: z.number(),
    viajantes_criancas: z.number(),
    total_viajantes: z.number(),
    visibilidade: VisibilidadeTypeSchema,
    data_criacao: z.iso.datetime(),
    rudiero: UsuarioSchema.pick({
        id: true,
        username: true,
        nome: true,
        email: true,
    }),
    cidade_destino: CidadeParcialSchema,
    servicos: ServicosViagemSchema,
});

export const ViagemResponseSchema = z.object({
    mensagem: z.string(),
    viagem: ViagemSchema,
});

// Exportações dos Tipos DTO
export type ServicoViagemDTO = z.infer<typeof ServicoViagemSchema>;
export type ServicosViagemDTO = z.infer<typeof ServicosViagemSchema>;

export type ViagemDTO = z.infer<typeof ViagemSchema>;

export type CriarViagemRequestDTO = z.infer<typeof CriarViagemResponseDTO>;
export type ViagemResponseDTO = z.infer<typeof ViagemResponseSchema>;
