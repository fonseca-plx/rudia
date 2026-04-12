import { z } from 'zod';

// Schema Zod para Requisições
export const CriarViagemResponseDTO = z.object({});

// Schema Zod para Respostas

// Exportações dos Tipos DTO
export type CriarViagemRequestDTO = z.infer<typeof CriarViagemResponseDTO>;
