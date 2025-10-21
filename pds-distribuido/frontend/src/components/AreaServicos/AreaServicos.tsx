'use client'

import { useState } from "react"
import { Servico } from "@/components/utils/interfaces"
import { CardServico } from "@/components/CardServico/CardServico"
import ModalCardServico from "@/components/ModalCardServico/ModalCardServico"
import BarraPesquisaServicos from "@/components/BarraPesquisaServicos/BarraPesquisaServicos"
import FiltrosDeServico from "@/components/FiltrosDeServico/FiltrosDeServico"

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
        <div className="flex flex-wrap justify-start items-center w-[220px] md:w-[460px] lg:w-[700px] gap-5">
            <div className="w-full">
                <BarraPesquisaServicos />
                <FiltrosDeServico />
            </div>
            
            { servicos.map(servico => {
                return <CardServico 
                    key={servico.id} 
                    servico={servico}
                    onClick={eventoClick}
                />
                })
            }

            { modalAberto && (
                <ModalCardServico
                    servico={servicoSelecionado}
                    open={modalAberto}
                    onOpenChange={setModalAberto}
                /> 
            )}
        </div>
    )
}