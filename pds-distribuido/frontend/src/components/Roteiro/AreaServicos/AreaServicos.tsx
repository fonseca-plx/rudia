'use client'

import { useState } from "react"
import { Servico } from "@/components/utils/interfaces"
import { CardServico } from "@/components/Roteiro/CardServico/CardServico"
import ModalCardServico from "@/components/Roteiro/ModalCardServico/ModalCardServico"
import BarraPesquisaServicos from "@/components/Roteiro/BarraPesquisaServicos/BarraPesquisaServicos"
import FiltroServico from "@/components/Roteiro/FiltroServico/FiltroServico"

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
        <div className="flex flex-col items-center justify-center gap-5">
            <div className="w-full flex flex-col md:flex-row items-center">
                <BarraPesquisaServicos />
                <FiltroServico />
            </div>
            
            <div className="flex flex-wrap justify-start items-center w-[220px] md:w-[460px] lg:w-[700px] gap-5">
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
        </div>
    )
}