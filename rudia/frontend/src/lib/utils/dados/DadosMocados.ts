import { AvaliacaoGET } from "@/types/geral";
import { ServicoGET } from "@/types/servico";

export const servicos: ServicoGET[] = [
    // =========================
    // HOSPEDAGEM
    // =========================
    {
        id: 1,
        nome: "Hotel Brisa do Atlântico",
        descricao:
            "Hotel localizado à beira-mar em Ponta Negra, ideal para famílias, casais e viajantes que desejam conforto e praticidade. Oferece quartos amplos e climatizados, café da manhã regional incluso, piscina com vista para o mar, Wi-Fi gratuito e fácil acesso ao Morro do Careca e aos principais restaurantes da região.",
        avaliacao_geral: 4.7,
        preco_medio: 340,
        preco_minimo: 290,
        preco_maximo: 450,
        imagem_capa: "/imagens/informativos/hospedagem.png",
        capacidade_maxima: 4,
        ativo: true,
        data_admissao: new Date("2024-01-20"),
        data_atualizacao: new Date("2024-10-10"),
        total_avaliacoes: 186,
        parceiro: {
            id: 1,
            username: "brisadoatlantico",
            nome: "Brisa do Atlântico Hotéis",
            email: "contato@brisadoatlantico.com",
            telefone: "84999990000",
            cnpj: "12.111.222/0001-33",
            ativo: true,
            data_admissao: new Date("2023-07-01"),
            proposta_status: {
                status: "Aprovada",
                data_criacao: new Date("2023-06-15"),
            },
        },
        categoria: { id: 1, nome: "Hospedagem" },
        cidade: {
            id: 1,
            nome: "Natal",
            estado: { id: 1, nome: "Rio Grande do Norte", sigla: "RN" },
        },
        endereco: {
            id: 1,
            cep: "59090-400",
            logradouro: "Av. Eng. Roberto Freire",
            numero: "4200",
        },
        horarios_funcionamento: [
            { id: 1, dia_semana: "SEG", hora_abertura: "00:00", hora_fechamento: "23:59" },
        ],
        tags: [
            { id: 1, nome: "Beira-mar", descricao: "Localizado em frente à praia", categoria: { id: 1, nome: "Hospedagem" } },
            { id: 2, nome: "Piscina", descricao: "Piscina com vista para o oceano", categoria: { id: 1, nome: "Hospedagem" } },
        ],
    },

    {
        id: 2,
        nome: "Pousada Sol & Dunas",
        descricao:
            "Pousada charmosa e aconchegante situada próxima às dunas de Genipabu, perfeita para quem busca tranquilidade e contato com a natureza. Oferece suítes confortáveis, café da manhã artesanal, área de descanso ao ar livre e atendimento personalizado focado na experiência do hóspede.",
        avaliacao_geral: 4.6,
        preco_medio: 230,
        preco_minimo: 190,
        preco_maximo: 320,
        imagem_capa: "/imagens/informativos/hospedagem.png",
        capacidade_maxima: 3,
        ativo: true,
        data_admissao: new Date("2023-10-05"),
        data_atualizacao: new Date("2024-09-01"),
        total_avaliacoes: 97,
        parceiro: {
            id: 2,
            username: "soledunas",
            nome: "Pousada Sol & Dunas",
            email: "contato@soledunas.com",
            cnpj: "44.555.666/0001-77",
            ativo: true,
            proposta_status: {
                status: "Aprovada",
                data_criacao: new Date("2023-09-10"),
            },
        },
        categoria: { id: 1, nome: "Hospedagem" },
        cidade: {
            id: 2,
            nome: "Extremoz",
            estado: { id: 1, nome: "Rio Grande do Norte", sigla: "RN" },
        },
        endereco: {
            id: 2,
            cep: "59575-000",
            logradouro: "Rua das Dunas",
            numero: "85",
        },
        horarios_funcionamento: [
            { id: 2, dia_semana: "SEG", hora_abertura: "00:00", hora_fechamento: "23:59" },
        ],
        tags: [
            { id: 3, nome: "Natureza", descricao: "Próximo às dunas", categoria: { id: 1, nome: "Hospedagem" } },
            { id: 4, nome: "Tranquilidade", descricao: "Ambiente calmo e reservado", categoria: { id: 1, nome: "Hospedagem" } },
        ],
    },

    {
        id: 3,
        nome: "Hotel Centro Natal",
        descricao:
            "Hotel urbano localizado na região central de Natal, indicado para viajantes a trabalho ou turistas que desejam fácil acesso a serviços, comércio e transporte público. Conta com quartos funcionais, café da manhã rápido, recepção 24h e excelente custo-benefício.",
        avaliacao_geral: 4.2,
        preco_medio: 210,
        preco_minimo: 180,
        preco_maximo: 280,
        imagem_capa: "/imagens/informativos/hospedagem.png",
        capacidade_maxima: 2,
        ativo: true,
        data_admissao: new Date("2024-02-12"),
        data_atualizacao: new Date("2024-11-02"),
        total_avaliacoes: 64,
        parceiro: {
            id: 3,
            username: "centronatal",
            nome: "Hotel Centro Natal",
            email: "contato@centronatal.com",
            cnpj: "88.999.000/0001-11",
            ativo: true,
            proposta_status: {
                status: "Aprovada",
                data_criacao: new Date("2024-01-20"),
            },
        },
        categoria: { id: 1, nome: "Hospedagem" },
        cidade: {
            id: 1,
            nome: "Natal",
            estado: { id: 1, nome: "Rio Grande do Norte", sigla: "RN" },
        },
        endereco: {
            id: 3,
            cep: "59025-000",
            logradouro: "Av. Rio Branco",
            numero: "550",
        },
        horarios_funcionamento: [
            { id: 3, dia_semana: "SEG", hora_abertura: "00:00", hora_fechamento: "23:59" },
        ],
        tags: [
            { id: 5, nome: "Centro", descricao: "Região central da cidade", categoria: { id: 1, nome: "Hospedagem" } },
            { id: 6, nome: "Econômico", descricao: "Ótimo custo-benefício", categoria: { id: 1, nome: "Hospedagem" } },
        ],
    },

    // =========================
    // ALIMENTAÇÃO
    // =========================
    {
        id: 4,
        nome: "Restaurante Sabor Potiguar",
        descricao:
            "Restaurante especializado na culinária típica do Rio Grande do Norte, oferecendo pratos regionais como carne de sol, macaxeira, feijão verde e frutos do mar frescos. Ambiente acolhedor, ideal para famílias e turistas que desejam conhecer a gastronomia local.",
        avaliacao_geral: 4.8,
        preco_medio: 85,
        preco_minimo: 45,
        preco_maximo: 140,
        imagem_capa: "/imagens/informativos/alimentacao.png",
        capacidade_maxima: 90,
        ativo: true,
        data_admissao: new Date("2023-11-01"),
        data_atualizacao: new Date("2024-09-15"),
        total_avaliacoes: 412,
        parceiro: {
            id: 4,
            username: "saborpotiguar",
            nome: "Sabor Potiguar LTDA",
            email: "contato@saborpotiguar.com",
            cnpj: "10.222.333/0001-44",
            ativo: true,
            proposta_status: {
                status: "Aprovada",
                data_criacao: new Date("2023-10-10"),
            },
        },
        categoria: { id: 2, nome: "Alimentação" },
        cidade: {
            id: 1,
            nome: "Natal",
            estado: { id: 1, nome: "Rio Grande do Norte", sigla: "RN" },
        },
        endereco: {
            id: 4,
            cep: "59090-000",
            logradouro: "Rua Praia de Ponta Negra",
            numero: "210",
        },
        horarios_funcionamento: [
            { id: 4, dia_semana: "SEX", hora_abertura: "11:30", hora_fechamento: "23:00" },
        ],
        tags: [
            { id: 7, nome: "Regional", descricao: "Comida típica potiguar", categoria: { id: 2, nome: "Alimentação" } },
            { id: 8, nome: "Família", descricao: "Ambiente familiar", categoria: { id: 2, nome: "Alimentação" } },
        ],
    },

    // =========================
    // LAZER
    // =========================
    {
        id: 7,
        nome: "Passeio Dunas de Genipabu",
        descricao:
            "Passeio turístico pelas famosas dunas de Genipabu, incluindo opções de buggy com ou sem emoção, paradas para fotos, lagoas naturais e contemplação das paisagens. Experiência ideal para quem deseja aventura e contato com um dos cartões-postais do RN.",
        avaliacao_geral: 4.9,
        preco_medio: 180,
        preco_minimo: 150,
        preco_maximo: 250,
        imagem_capa: "/imagens/informativos/lazer.png",
        capacidade_maxima: 20,
        ativo: true,
        data_admissao: new Date("2024-01-05"),
        data_atualizacao: new Date("2024-10-28"),
        total_avaliacoes: 530,
        parceiro: {
            id: 7,
            username: "genipabutur",
            nome: "Genipabu Turismo",
            email: "contato@genipabutur.com",
            cnpj: "66.777.888/0001-99",
            ativo: true,
            proposta_status: {
                status: "Aprovada",
                data_criacao: new Date("2023-12-20"),
            },
        },
        categoria: { id: 3, nome: "Lazer" },
        cidade: {
            id: 2,
            nome: "Extremoz",
            estado: { id: 1, nome: "Rio Grande do Norte", sigla: "RN" },
        },
        endereco: {
            id: 7,
            cep: "59575-000",
            logradouro: "Acesso às Dunas",
            numero: "S/N",
        },
        horarios_funcionamento: [
            { id: 7, dia_semana: "SAB", hora_abertura: "08:00", hora_fechamento: "16:30" },
        ],
        tags: [
            { id: 9, nome: "Aventura", descricao: "Passeio radical", categoria: { id: 3, nome: "Lazer" } },
            { id: 10, nome: "Paisagem", descricao: "Cenários naturais", categoria: { id: 3, nome: "Lazer" } },
        ],
    },

    // =========================
    // TRANSPORTE
    // =========================
    {
        id: 10,
        nome: "Transfer Aeroporto Natal",
        descricao:
            "Serviço de transporte privativo entre o Aeroporto Internacional de Natal e hotéis da região metropolitana. Veículos climatizados, motoristas experientes e pontualidade garantida, ideal para quem busca conforto e segurança na chegada ou saída da cidade.",
        avaliacao_geral: 4.8,
        preco_medio: 160,
        preco_minimo: 130,
        preco_maximo: 220,
        imagem_capa: "/imagens/informativos/transporte.png",
        capacidade_maxima: 5,
        ativo: true,
        data_admissao: new Date("2023-08-15"),
        data_atualizacao: new Date("2024-08-25"),
        total_avaliacoes: 298,
        parceiro: {
            id: 10,
            username: "transfernatal",
            nome: "Transfer Natal Premium",
            email: "contato@transfernatal.com",
            cnpj: "55.666.777/0001-88",
            ativo: true,
            proposta_status: {
                status: "Aprovada",
                data_criacao: new Date("2023-07-10"),
            },
        },
        categoria: { id: 4, nome: "Transporte" },
        cidade: {
            id: 1,
            nome: "Natal",
            estado: { id: 1, nome: "Rio Grande do Norte", sigla: "RN" },
        },
        endereco: {
            id: 10,
            cep: "59290-000",
            logradouro: "Aeroporto Internacional Aluízio Alves",
            numero: "S/N",
        },
        horarios_funcionamento: [
            { id: 10, dia_semana: "SEG", hora_abertura: "00:00", hora_fechamento: "23:59" },
        ],
        tags: [
            { id: 11, nome: "Privativo", descricao: "Transporte exclusivo", categoria: { id: 4, nome: "Transporte" } },
            { id: 12, nome: "Aeroporto", descricao: "Ligação com aeroporto", categoria: { id: 4, nome: "Transporte" } },
        ],
    },
];

export const avaliacoes: AvaliacaoGET[] = [
    {
        id: 1,
        nota: 5,
        comentario:
            "Experiência excelente do início ao fim. O atendimento foi muito atencioso, o serviço entregue exatamente como descrito e a localização facilitou bastante o roteiro da viagem. Com certeza voltaria a contratar novamente.",
        rudiero: {
            id: 1,
            username: "joaosilva",
            nome: "João Pedro Silva",
            email: "joao.silva@email.com",
            foto_perfil: "/imagens/usuarios/joao.png",
            data_nascimento: "1998-04-12",
            genero: "Masculino",
        },
    },
    {
        id: 2,
        nota: 4,
        comentario:
            "Gostei bastante da experiência no geral. O serviço foi bem organizado e cumpriu o que prometeu. Apenas pequenos detalhes poderiam melhorar, mas nada que comprometa a qualidade. Recomendo para quem visita o RN.",
        rudiero: {
            id: 2,
            username: "marianacosta",
            nome: "Mariana Costa",
            email: "mariana.costa@email.com",
            foto_perfil: "/imagens/usuarios/mariana.png",
            data_nascimento: "2000-09-03",
            genero: "Feminino",
        },
    },
    {
        id: 3,
        nota: 5,
        comentario:
            "Foi uma das melhores escolhas da viagem. Tudo funcionou muito bem, desde o atendimento até a execução do serviço. A experiência agregou bastante ao nosso roteiro em Natal.",
        rudiero: {
            id: 3,
            username: "lucasrn",
            nome: "Lucas Andrade",
            email: "lucas.andrade@email.com",
            foto_perfil: "/imagens/usuarios/lucas.png",
            data_nascimento: "1997-01-20",
            genero: "Masculino",
        },
    },
    {
        id: 4,
        nota: 3,
        comentario:
            "O serviço é bom, mas achei que poderia ter mais informações no momento da contratação. No geral, atendeu às expectativas e não tive problemas durante o uso.",
        rudiero: {
            id: 4,
            username: "carolvieira",
            nome: "Carolina Vieira",
            email: "carolina.vieira@email.com",
            foto_perfil: "/imagens/usuarios/carolina.png",
            data_nascimento: "2001-06-15",
            genero: "Feminino",
        },
    },
    {
        id: 5,
        nota: 4,
        comentario:
            "Serviço bem executado e equipe educada. Foi uma experiência tranquila e segura, principalmente para quem não conhece bem a região. Utilizaria novamente em outra viagem.",
        rudiero: {
            id: 5,
            username: "rafael.tur",
            nome: "Rafael Monteiro",
            email: "rafael.monteiro@email.com",
            foto_perfil: "/imagens/usuarios/rafael.png",
            data_nascimento: "1995-11-08",
            genero: "Prefiro Não Informar",
        },
    },
]