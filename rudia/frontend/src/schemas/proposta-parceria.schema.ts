import { z } from 'zod';
import { RegistroRudieroRequestSchema } from './registro-rudiero.schema';
import { UsuarioSchema } from './autenticacao.schema';
import { PropostaStatusSchema } from './geral.schema';

// Schema Zod para Requisições
export const PropostaParceriaRequestSchema = RegistroRudieroRequestSchema.pick({
    username: true,
    email: true,
    password: true,
    password_confirm: true,
}).extend({
    // "nome": "Buggy Tour RN",
    // "cnpj": "34567890000112",
    // "telefone": "84991234567"
});

// Schema Zod para Respostas
export const ParceiroSchema = UsuarioSchema.extend({
    cnpj: z.string(),
    ativo: z.boolean(),
    data_admissao: z.string().nullish(),
    proposta_status: PropostaStatusSchema,
});

export const PropostaParceriaResponseSchema = z.object({
    message: z.string(),
    parceiro: ParceiroSchema,
});

// Exportações dos Tipos DTO
export type ParceiroDTO = z.infer<typeof ParceiroSchema>;

export type PropostaParceriaRequestDTO = z.infer<
    typeof PropostaParceriaRequestSchema
>;
export type PropostaParceriaResponseDTO = z.infer<
    typeof PropostaParceriaResponseSchema
>;
