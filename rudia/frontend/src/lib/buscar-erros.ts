import { ViagemPersonalizadaStateDTO } from '@/schemas/viagem.schema';

export const buscarErrosPorEtapa = (
    errosMapeados: Record<
        keyof ViagemPersonalizadaStateDTO | 'server',
        string[]
    >,
): Record<number, string[]> => {
    return {
        1: [
            ...errosMapeados.cidade_destino,
            ...errosMapeados.dias,
            ...errosMapeados.viajantes_adultos,
        ],
        2: [...errosMapeados.hospedagem],
        3: [...errosMapeados.lazer],
        4: [...errosMapeados.alimentacao],
        5: [...errosMapeados.transporte],
        6: [...errosMapeados.server],
    };
};
