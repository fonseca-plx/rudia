'use client'

import { Servico } from "@/components/utils/interfaces"
import { CardServico } from "@/components/CardServico/CardServico"
import ModalCard from "../ModalCard/ModalCard"
import { useState } from "react"

interface AreaServicosProps {
    servicos: Servico[]
    setServicos: React.Dispatch<React.SetStateAction<Servico[]>>
}

export default function AreaServicos({ servicos, setServicos }: AreaServicosProps) {
    const [modalAberto, setModalAberto] = useState<boolean>(false);
    const [servicoSelecionado, setServicoSelecionado] = useState<Servico | null>(null);

    const eventoClick = (servico: Servico) => {
        setServicoSelecionado(servico);
        setModalAberto(true);
    }

    return (
        <div className="flex flex-wrap justify-start items-center w-[220px] md:w-[460px] lg:w-[700px] gap-5 ">
            { servicos.map(servico => {
                return <CardServico 
                    key={servico.id} 
                    servico={servico}
                    onClick={eventoClick}
                />
                })
            }

            { modalAberto && (
                <ModalCard
                    servico={servicoSelecionado}
                    open={modalAberto}
                    onOpenChange={setModalAberto}
                /> 
            )}
        </div>
    )
}