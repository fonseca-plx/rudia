import { Visibilidade } from '@/types/geral';
import { AcaoViagemPersonalizada, EstadoViagemPersonalizada } from './types';

export const estadoInicialViagemPersonalizada: EstadoViagemPersonalizada = {
    etapa: 1,
    viagem: {
        nome: '',
        descricao: '',
        dias: null,
        viajantes_adultos: 0,
        viajantes_criancas: 0,
        visibilidade: Visibilidade.PRIVADO,
        cidade_destino: null,
        hospedagem: null,
        lazer: [],
        alimentacao: [],
        transporte: null,
    },
    valor_total: 0,
};

export const reducer = (
    state: EstadoViagemPersonalizada,
    action: AcaoViagemPersonalizada,
): EstadoViagemPersonalizada => {
    switch (action.type) {
        case 'ATUALIZAR_ATRIBUTO':
            const campo = action.payload.campo;

            return {
                ...state,
                viagem: {
                    ...state.viagem,
                    [campo]: action.payload.valor,
                },
            };

        case 'ATUALIZAR_VIAGEM':
            return { ...state, viagem: action.payload };

        case 'ATUALIZAR_ETAPA':
            return { ...state, etapa: action.payload };
        
        case 'CARREGAR_DADOS_SALVOS':
            return action.payload;

        case 'RESETAR_VIAGEM_PERSONALIZADA':
            return estadoInicialViagemPersonalizada;
        
        case 'ATUALIZAR_VALOR_TOTAL':
            return { ...state, valor_total: action.payload };
        
        default:
            return state;
    }
};
