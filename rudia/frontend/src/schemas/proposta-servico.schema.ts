import { z } from 'zod';

// Schema Zod para Requisições
export const PropostaServicoRequestSchema = z.object({});

// Schema Zod para Respostas

// Exportações dos Tipos DTO
export type PropostaServicoRequestDTO = z.infer<
    typeof PropostaServicoRequestSchema
>;
