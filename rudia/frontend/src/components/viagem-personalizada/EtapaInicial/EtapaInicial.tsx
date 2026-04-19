'use client';

import CampoAdicao from './CamposFormularioInicial/CampoAdicao';
import CampoNumerico from './CamposFormularioInicial/CampoNumerico';
import CampoSelecao from './CamposFormularioInicial/CampoSelecao';
import CardInformativo from '../Cards/CardInformativo';

const infoViagemPersonalizada = [
    {
        titulo: 'Hospedagens',
        descricao:
            'Escolha entre hóteis, pousadas, casas, apartamentos, resorts e muito mais!',
        imagemUrl: '/imagens/informativos/hospedagem.png',
    },
    {
        titulo: 'Lazer',
        descricao:
            'Praias, cinemas, parques, trilhas; tudo de acordo com as suas preferências.',
        imagemUrl: '/imagens/informativos/lazer.png',
    },
    {
        titulo: 'Gastronomia',
        descricao:
            'Descubra seu próximo restaurante favorito: do barzinho regional à pizzaria italiana.',
        imagemUrl: '/imagens/informativos/alimentacao.png',
    },
    {
        titulo: 'Transporte',
        descricao:
            'Inclua seu meio de transporte no planejamento e tenha tudo à mão sempre!',
        imagemUrl: '/imagens/informativos/transporte.png',
    },
    {
        titulo: 'Pontos turísticos',
        descricao:
            'Desfrute o melhor de cada cidade! Veja centros históricos, museus e parques naturais.',
        imagemUrl: '/imagens/informativos/ponto_turistico.png',
    },
    {
        titulo: 'Comunidade',
        descricao:
            'Se junte com quem compartilha do mesmo amor por viajar que você; viajar é compartilhar!',
        imagemUrl: '/imagens/informativos/comunidade.png',
    },
];

export default function EtapaInicial() {
    return (
        <div className="flex flex-col items-center mt-6 space-y-4">
            {/* Formulário de dados iniciais da viagem personalizada */}
            <p className="text-muted-foreground text-sm">
                Preencha os dados básicos da sua viagem
            </p>
            <div className="flex items-center p-1.5 gap-1.5 border-2 border-amber-600 rounded-md text-xs">
                {/* Selecionar Cidade de Destino */}
                <CampoSelecao />

                {/* Informar a Quantidade de Dias */}
                <CampoNumerico />

                {/* Informa a Quantidade de Viajantes - Adultos e Crianças */}
                <CampoAdicao />
            </div>

            {/* Cards para mostruario de informações sobre a criação de uma viagem personalizada */}
            <div className="flex flex-col justify-center items-center mt-8">
                <h1 className="text-indigo-950 text-2xl font-bold text-start w-full mb-4">
                    Crie uma viagem e aproveite!
                </h1>
                <div className="flex flex-wrap w-[220px] md:w-[460px] lg:w-[700px] gap-5">
                    {infoViagemPersonalizada.map((card, index) => (
                        <CardInformativo
                            key={index}
                            titulo={card.titulo}
                            descricao={card.descricao}
                            imagemUrl={card.imagemUrl}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
