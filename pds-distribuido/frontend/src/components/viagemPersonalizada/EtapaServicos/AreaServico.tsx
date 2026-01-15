'use client';

import { ServicoGET } from "@/types/servico";
import CardServico from "../Cards/CardServico";
import BarraPesquisa from "@/components/common/BarraPesquisa/BarraPesquisaGeral";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Filter } from "lucide-react";
import { useViagemPersonalizada } from "@/contexts/ContextoViagemPersonalizada/ContextoViagemPersonalizada";
import { useState } from "react";
import ModalCardServico from "../Cards/ModalCardServico";

export const servicosMock: ServicoGET[] = [
    {
        id: 1,
        nome: "Hotel Vista Azul",
        descricao: "Hotel confortável com vista para o mar e café da manhã incluso. lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        avaliacao_geral: 4.6,
        preco_medio: 320,
        preco_minimo: 280,
        preco_maximo: 450,
        imagem_capa: "/imagens/informativos/hospedagem.png",
        capacidade_maxima: 4,
        ativo: true,
        data_admissao: new Date("2024-01-15"),
        data_atualizacao: new Date("2024-10-20"),
        total_avaliacoes: 128,
        parceiro: {
            id: 1,
            username: "vistaazul",
            nome: "Vista Azul Turismo",
            email: "contato@vistaazul.com",
            telefone: "21999999999",
            foto_perfil: "/imagens/parceiros/vistaazul.png",
            url_instagram: "https://instagram.com/vistaazul",
            cnpj: "12.345.678/0001-90",
            ativo: true,
            data_admissao: new Date("2023-06-10"),
            proposta_status: {
                status: "Aprovada",
                data_criacao: new Date("2023-05-20"),
            },
        },
        categoria: {
            id: 1,
            nome: "Hospedagem",
        },
        cidade: {
            id: 1,
            nome: "Rio de Janeiro",
            estado: {
                id: 1,
                nome: "Rio de Janeiro",
                sigla: "RJ",
            },
        },
        endereco: {
            id: 1,
            cep: "22040-020",
            logradouro: "Av. Atlântica",
            numero: "1702",
        },
        horarios_funcionamento: [
            {
                id: 1,
                dia_semana: "SEG",
                hora_abertura: "00:00",
                hora_fechamento: "23:59",
            },
        ],
    },

    {
        id: 2,
        nome: "Restaurante Sabor da Serra",
        descricao: "Culinária regional com pratos típicos e ambiente familiar.",
        avaliacao_geral: 4.8,
        preco_medio: 75,
        preco_minimo: 45,
        preco_maximo: 120,
        imagem_capa: "/imagens/informativos/alimentacao.png",
        capacidade_maxima: 80,
        ativo: true,
        data_admissao: new Date("2023-11-05"),
        data_atualizacao: new Date("2024-09-12"),
        total_avaliacoes: 342,
        parceiro: {
            id: 2,
            username: "saboresbr",
            nome: "Sabores do Brasil LTDA",
            email: "contato@saboresbr.com",
            telefone: "12988887777",
            cnpj: "98.765.432/0001-10",
            ativo: true,
            proposta_status: {
                status: "Aprovada",
                data_criacao: new Date("2023-09-01"),
            },
        },
        categoria: {
            id: 2,
            nome: "Alimentação",
        },
        cidade: {
            id: 2,
            nome: "Campos do Jordão",
            estado: {
                id: 2,
                nome: "São Paulo",
                sigla: "SP",
            },
        },
        endereco: {
            id: 2,
            cep: "12460-000",
            logradouro: "Rua das Hortênsias",
            numero: "320",
        },
        horarios_funcionamento: [
            {
                id: 2,
                dia_semana: "SEX",
                hora_abertura: "11:30",
                hora_fechamento: "23:00",
            },
        ],
    },

    {
        id: 3,
        nome: "Passeio Ilha Dourada",
        descricao: "Passeio guiado com trilhas leves e áreas para banho.",
        avaliacao_geral: 4.4,
        preco_medio: 150,
        preco_minimo: 120,
        preco_maximo: 200,
        imagem_capa: "/imagens/informativos/lazer.png",
        capacidade_maxima: 25,
        ativo: true,
        data_admissao: new Date("2024-02-10"),
        data_atualizacao: new Date("2024-11-01"),
        total_avaliacoes: 89,
        parceiro: {
            id: 3,
            username: "aventurasnat",
            nome: "Aventuras Naturais",
            email: "contato@aventurasnat.com",
            cnpj: "11.222.333/0001-55",
            ativo: true,
            proposta_status: {
                status: "Aprovada",
                data_criacao: new Date("2024-01-05"),
            },
        },
        categoria: {
            id: 3,
            nome: "Lazer",
        },
        cidade: {
            id: 3,
            nome: "Angra dos Reis",
            estado: {
                id: 3,
                nome: "Rio de Janeiro",
                sigla: "RJ",
            },
        },
        endereco: {
            id: 3,
            cep: "23900-000",
            logradouro: "Cais Santa Luzia",
            numero: "S/N",
        },
        horarios_funcionamento: [
            {
                id: 3,
                dia_semana: "SAB",
                hora_abertura: "08:00",
                hora_fechamento: "17:00",
            },
        ],
    },

    {
        id: 4,
        nome: "Transfer Executivo Aeroporto",
        descricao: "Transporte privativo com conforto e pontualidade.",
        avaliacao_geral: 4.9,
        preco_medio: 180,
        preco_minimo: 150,
        preco_maximo: 250,
        imagem_capa: "/imagens/informativos/transporte.png",
        capacidade_maxima: 5,
        ativo: true,
        data_admissao: new Date("2023-08-20"),
        data_atualizacao: new Date("2024-08-30"),
        total_avaliacoes: 215,
        parceiro: {
            id: 4,
            username: "primetransfer",
            nome: "Prime Transfer",
            email: "contato@primetransfer.com",
            telefone: "11977776666",
            cnpj: "55.444.333/0001-22",
            ativo: true,
            proposta_status: {
                status: "Aprovada",
                data_criacao: new Date("2023-07-10"),
            },
        },
        categoria: {
            id: 4,
            nome: "Transporte",
        },
        cidade: {
            id: 4,
            nome: "São Paulo",
            estado: {
                id: 4,
                nome: "São Paulo",
                sigla: "SP",
            },
        },
        endereco: {
            id: 4,
            cep: "07190-100",
            logradouro: "Rod. Hélio Smidt",
            numero: "S/N",
            complemento: "Aeroporto Internacional",
        },
        horarios_funcionamento: [
            {
                id: 4,
                dia_semana: "SEG",
                hora_abertura: "00:00",
                hora_fechamento: "23:59",
            },
        ],
    },
];

interface AreaServicoProps {
    titulo: string;
    placeholder: string;
    categoriaId: number;
}

export default function AreaServico({ titulo, placeholder, categoriaId }: AreaServicoProps) {
    const { estado, atualizarAtributo } = useViagemPersonalizada();
    const [servicoSelecionado, setServicoSelecionado] = useState<ServicoGET | null>(null);

    const abrirModal = (servico: ServicoGET) => {
        setServicoSelecionado(servico);
    }

    const fecharModal = () => {
        setServicoSelecionado(null);
    }

    return (
        <div className="flex flex-col mt-5 space-y-5">
            <h1 className="text-muted-foreground text-xl text-center my-5">{titulo}</h1>

            {/* Area de Filtro */}
            <div className="flex justify-center items-center gap-3">
                <BarraPesquisa 
                    placeholder={placeholder}
                />
                <div>
                    <Button variant="ghost" size="icon-lg" className="cursor-pointer"><Filter className="text-indigo-950 size-5"/></Button>
                    <Button variant="ghost" size="icon-lg" className="cursor-pointer"><ArrowUpDown className="text-indigo-950 size-5"/></Button>
                </div>
            </div>

            {/* Area de Cards */}
            <div className="flex flex-wrap w-[220px] md:w-[460px] lg:w-[700px] m-auto mt-8 gap-5">
                {
                    servicosMock
                        .filter(servico => servico.categoria.id === categoriaId)
                        .map((servico) => (
                        <CardServico
                            key={ servico.id }
                            servico={ servico }
                            onClick={ abrirModal }
                            className="border border-amber-600"
                        />
                    ))
                }
            </div>

            {/* Modal do Card Clicado */}
            <ModalCardServico 
                servico={servicoSelecionado}
                viagem={estado.viagem}
                atualizarAtributo={atualizarAtributo}
                onClose={fecharModal}
            />
        </div>
    )
}