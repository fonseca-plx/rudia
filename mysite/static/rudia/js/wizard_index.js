document.addEventListener("DOMContentLoaded", function() {
    const wizardOverlay = document.querySelector(".wizard-overlay");
    const abrirWizardBtn = document.getElementById("abrirWizard");

    if (!wizardOverlay || !abrirWizardBtn) {
        console.error("Elementos do wizard não encontrados!");
        return;
    }

    let wizardData = {
        destino: "",
        diasViagem: "",
        diasSemana: [],
        estilo: "",
        atracoes: "",
        orcamento: "",
        horario: "",
        companhia: "",
        hospedagem: "",
        transporte: "",
        alimentacao: "",
        nome: "",
        email: "",
        preferencias: ""
    };

    function openWizard() {
        wizardOverlay.classList.remove("d-none");
        wizardOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeWizard() {
        wizardOverlay.classList.remove("active");
        wizardOverlay.classList.add("d-none");
        document.body.style.overflow = "auto";
    }

    abrirWizardBtn.addEventListener("click", openWizard);

    wizardOverlay.addEventListener("click", function(e) {
        if (e.target === wizardOverlay) {
            closeWizard();
        }
    });

    document.querySelectorAll(".weekday-btn").forEach(btn => {
        btn.addEventListener("click", function() {
            this.classList.toggle("active");
        });
    });

    document.querySelectorAll(".next-btn").forEach(btn => {
        btn.addEventListener("click", function() {
            const currentStep = this.closest(".wizard-step");
            const nextStepNumber = this.getAttribute("data-next");

            if (currentStep.classList.contains("step-1")) {
                wizardData.destino = document.getElementById("destino").value;
                wizardData.diasViagem = document.getElementById("diasViagem").value;
                wizardData.diasSemana = Array.from(document.querySelectorAll(".weekday-btn.active"))
                                             .map(btn => btn.dataset.day);
            } else if (currentStep.classList.contains("step-2")) {
                wizardData.estilo = document.getElementById("estilo").value;
                // Preencher depois os radio buttons com ID apropriado para atrações e orçamento
            } else if (currentStep.classList.contains("step-3")) {
                // Preencher depois os radio buttons com ID apropriado para horário e companhia
            } else if (currentStep.classList.contains("step-4")) {
                // Preencher depois os campos para hospedagem, transporte e alimentação
            }

            // Avançar para a próxima etapa
            currentStep.classList.remove("active");
            document.querySelector(`.step-${nextStepNumber}`).classList.add("active");

            // Atualizar progresso visual
            document.querySelectorAll(".step-indicator").forEach(indicator => {
                indicator.classList.toggle("active", indicator.dataset.step == nextStepNumber);
            });

            // Se for etapa 5 (Resumo), preencher os campos
            if (nextStepNumber === "5") {
                document.getElementById("resumo-destino").textContent = wizardData.destino;
                document.getElementById("resumo-diasViagem").textContent = wizardData.diasViagem;
                document.getElementById("resumo-diasSemana").textContent = wizardData.diasSemana.join(", ");
                document.getElementById("resumo-nome").textContent = wizardData.nome;
                document.getElementById("resumo-email").textContent = wizardData.email;
                document.getElementById("resumo-preferencias").textContent = wizardData.preferencias;
                // Adicionar os novos campos no resumo quando forem implementados
            }
        });
    });

    // Fechar com ESC
    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape" && wizardOverlay.classList.contains("active")) {
            closeWizard();
        }
    });

    // Finalizar
    document.getElementById("finalizarWizard").addEventListener("click", function() {
        console.log("Dados finais do wizard:", wizardData);
        alert("Viagem concluída! Veja o console para detalhes.");
        closeWizard();
    });
});


function preencherResumo() {
    // Etapa 1
    const destino = document.getElementById('destino').value;
    const diasViagem = document.getElementById('diasViagem').value;

    // Dias da semana - pegar os botões com classe active (se você marca eles assim)
    const diasBtns = document.querySelectorAll('.weekday-btn.active');
    const diasSelecionados = Array.from(diasBtns).map(btn => btn.textContent).join(', ');

    // Etapa 2
    const estilo = document.getElementById('estilo').value;
    const estiloTexto = document.querySelector(`#estilo option[value="${estilo}"]`)?.textContent || '';

    const atracoes = document.querySelector('input[name="atracoes"]:checked')?.value || '';
    const atracoesTexto = {
        'tranquilas': 'Tranquilas e contemplativas',
        'animadas': 'Animadas e com movimento',
        'mistas': 'Uma mistura das duas'
    }[atracoes] || '';

    const orcamento = document.querySelector('input[name="orcamento"]:checked')?.value || '';
    const orcamentoTexto = {
        'economico': 'Econômico',
        'intermediario': 'Intermediário',
        'premium': 'Premium'
    }[orcamento] || '';

    // Etapa 3
    const horario = document.querySelector('input[name="horario"]:checked')?.value || '';
    const horarioTexto = {
        'manha': 'Manhã',
        'tarde': 'Tarde',
        'noite': 'Noite'
    }[horario] || '';

    const companhia = document.querySelector('input[name="companhia"]:checked')?.value || '';
    const companhiaTexto = {
        'sozinho': 'Sozinho',
        'casal': 'Em casal',
        'familia': 'Com família',
        'amigos': 'Grupo de amigos'
    }[companhia] || '';

    // Etapa 4
    const hospedagemRadio = document.querySelector('input[name="hospedagem"]:checked');
    const hospedagemDetalhe = document.getElementById('hospedagem-detalhe').value.trim();
    let hospedagemTexto = '';
    if (hospedagemRadio) {
        hospedagemTexto = hospedagemRadio.value === 'sim' ? `Sim, em: ${hospedagemDetalhe}` : `Não. Prefere: ${hospedagemDetalhe || 'não informado'}`;
    }

    const transporte = document.getElementById('transporte').value;
    const transporteTexto = {
        'publico': 'Transporte público',
        'uber': 'Uber / Táxi',
        'carro': 'Carro alugado',
        'ape': 'A pé'
    }[transporte] || '';

    const alimentacao = document.getElementById('alimentacao').value;
    const alimentacaoTexto = {
        'regional': 'Comida regional',
        'frutosdomar': 'Frutos do mar',
        'vegana': 'Vegana',
        'semgluten': 'Sem glúten',
        'sempreferencia': 'Tanto faz'
    }[alimentacao] || '';

    // Preencher na tela
    document.getElementById('resumo-destino').textContent = destino;
    document.getElementById('resumo-diasViagem').textContent = diasViagem;
    document.getElementById('resumo-diasSemana').textContent = diasSelecionados || 'Não informado';
    document.getElementById('resumo-estilo').textContent = estiloTexto;
    document.getElementById('resumo-atracoes').textContent = atracoesTexto;
    document.getElementById('resumo-orcamento').textContent = orcamentoTexto;
    document.getElementById('resumo-horario').textContent = horarioTexto;
    document.getElementById('resumo-companhia').textContent = companhiaTexto;
    document.getElementById('resumo-hospedagem').textContent = hospedagemTexto;
    document.getElementById('resumo-transporte').textContent = transporteTexto;
    document.getElementById('resumo-alimentacao').textContent = alimentacaoTexto;
}

// Chama essa função quando o usuário chegar na etapa 5, por exemplo, no evento do botão "Próximo" da etapa 4:
document.querySelector('.step-4 .next-btn').addEventListener('click', () => {
    preencherResumo();
});

