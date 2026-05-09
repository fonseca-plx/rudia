import { z } from "zod";
import { CategoriaParcialSchema, TagSchema } from "./categoria-tag.schema";
import { CidadeParcialSchema } from "./cidade-estado.schema";
import { ResumoAvalicoesSchema } from "./geral.schema";
import {
  DiaSemanaTypeSchema,
  EnderecoSchema,
  HorarioFuncionamentoSchema as HorarioFuncionamentoBaseSchema,
  ServicoCompletoSchema,
  ServicoRestFulLinksSchema,
} from "./servico.schema";

// Schema Zod para Requisições
export const DiaSemanaSchema = DiaSemanaTypeSchema;

export const CategoriaServicoSchema = CategoriaParcialSchema;

export const TagServicoSchema = TagSchema;

export const CidadeServicoSchema = CidadeParcialSchema;

export const EnderecoServicoSchema = EnderecoSchema;

export const HorarioFuncionamentoSchema = HorarioFuncionamentoBaseSchema;

export const ParceiroServicoSchema = ServicoCompletoSchema.shape.parceiro;

export const AvaliacoesResumoSchema = ResumoAvalicoesSchema;

export const ServicoLinksSchema = ServicoRestFulLinksSchema;

export const ServicoSchema = ServicoCompletoSchema;

const HoraPayloadSchema = z
  .string()
  .regex(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/, "Hora invalida");

const PrecoPayloadSchema = z.preprocess(
  (value) => {
    if (typeof value === "number" && Number.isFinite(value)) {
      return value.toFixed(2);
    }

    if (typeof value === "string") {
      const normalizado = value.trim().replace(",", ".");
      if (normalizado === "") {
        return normalizado;
      }

      const numero = Number(normalizado);
      if (Number.isFinite(numero)) {
        return numero.toFixed(2);
      }
    }

    return value;
  },
  z.string().regex(/^\d+(?:\.\d{2})$/, "Preco invalido. Use formato 150.00"),
);

const DiaSemanaCreateSchema = z.enum([
  "DOM",
  "SEG",
  "TER",
  "QUA",
  "QUI",
  "SEX",
  "SAB",
]);

export const EnderecoCreateSchema = z.object({
  cep: z
    .string()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => value.length === 8, {
      message: "CEP deve conter 8 digitos numericos",
    })
    .transform((value) => value),
  logradouro: z.string().trim().min(1),
  numero: z.string().trim().min(1),
  complemento: z.string().trim().optional(),
});

export const HorarioFuncionamentoCreateSchema = z.object({
  dia_semana: DiaSemanaCreateSchema,
  hora_abertura: HoraPayloadSchema,
  hora_fechamento: HoraPayloadSchema,
});

export const PropostaServicoRequestSchema = z
  .object({
    nome: z.string().trim().min(1),
    descricao: z.string().trim().min(1),
    capacidade_maxima: z.number().positive().nullable().optional(),
    preco_minimo: PrecoPayloadSchema,
    preco_maximo: PrecoPayloadSchema,
    imagem_capa: z.string().trim().min(1),
    categoria: z.number().int().positive(),
    cidade: z.number().int().positive(),
    tags: z.array(z.number().int().positive()),
    endereco: EnderecoCreateSchema,
    horarios_funcionamento: z.array(HorarioFuncionamentoCreateSchema).min(1),
  })
  .refine((data) => Number(data.preco_maximo) >= Number(data.preco_minimo), {
    message: "preco_maximo deve ser maior ou igual ao preco_minimo",
    path: ["preco_maximo"],
  });

// Schema Zod para Respostas
export const PropostaServicoResponseSchema = ServicoSchema;

// Exportações dos Tipos DTO
export type DiaSemanaDTO = z.infer<typeof DiaSemanaSchema>;

export type CategoriaServicoDTO = z.infer<typeof CategoriaServicoSchema>;
export type TagServicoDTO = z.infer<typeof TagServicoSchema>;
export type CidadeServicoDTO = z.infer<typeof CidadeServicoSchema>;
export type EnderecoServicoDTO = z.infer<typeof EnderecoServicoSchema>;
export type HorarioFuncionamentoDTO = z.infer<
  typeof HorarioFuncionamentoSchema
>;
export type ParceiroServicoDTO = z.infer<typeof ParceiroServicoSchema>;
export type ServicoDTO = z.infer<typeof ServicoSchema>;

export type PropostaServicoRequestDTO = z.infer<
  typeof PropostaServicoRequestSchema
>;
export type PropostaServicoResponseDTO = z.infer<
  typeof PropostaServicoResponseSchema
>;
