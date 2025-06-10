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
                wizardData.nome = document.getElementById("nome").value;
                wizardData.email = document.getElementById("email").value;
            } else if (currentStep.classList.contains("step-3")) {
                wizardData.preferencias = document.getElementById("preferencias").value;
            }

            // Avançar para a próxima etapa
            currentStep.classList.remove("active");
            document.querySelector(`.step-${nextStepNumber}`).classList.add("active");

            // Atualizar progresso visual
            document.querySelectorAll(".step-indicator").forEach(indicator => {
                indicator.classList.toggle("active", indicator.dataset.step == nextStepNumber);
            });

            // Se for etapa 4, mostrar resumo
            if (nextStepNumber === "4") {
                document.getElementById("resumo-destino").textContent = wizardData.destino;
                document.getElementById("resumo-diasViagem").textContent = wizardData.diasViagem;
                document.getElementById("resumo-diasSemana").textContent = wizardData.diasSemana.join(", ");
                document.getElementById("resumo-nome").textContent = wizardData.nome;
                document.getElementById("resumo-email").textContent = wizardData.email;
                document.getElementById("resumo-preferencias").textContent = wizardData.preferencias;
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
