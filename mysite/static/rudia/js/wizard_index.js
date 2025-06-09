document.addEventListener("DOMContentLoaded", function() {
    // Selecionar elementos
    const wizardOverlay = document.querySelector(".wizard-overlay");
    const abrirWizardBtn = document.getElementById("abrirWizard");
    
    // Verificar se os elementos existem antes de continuar
    if (!wizardOverlay || !abrirWizardBtn) {
        console.error("Elementos do wizard não encontrados!");
        return;
    }

    // Função para abrir o wizard
    function openWizard() {
        try {
            wizardOverlay.classList.remove("d-none");
            wizardOverlay.classList.add("active");
            document.body.style.overflow = "hidden";
        } catch (error) {
            console.error("Erro ao abrir wizard:", error);
        }
    }

    // Função para fechar o wizard
    function closeWizard() {
        try {
            wizardOverlay.classList.remove("active");
            wizardOverlay.classList.add("d-none");
            document.body.style.overflow = "auto";
        } catch (error) {
            console.error("Erro ao fechar wizard:", error);
        }
    }

    // Evento para abrir o wizard
    abrirWizardBtn.addEventListener("click", openWizard);

    // Fechar ao clicar fora do conteúdo
    wizardOverlay.addEventListener("click", function(e) {
        if (e.target === wizardOverlay) {
            closeWizard();
        }
    });

    // Selecionar dias da semana (se existirem)
    const weekdayBtns = document.querySelectorAll(".weekday-btn");
    if (weekdayBtns.length > 0) {
        weekdayBtns.forEach(btn => {
            btn.addEventListener("click", function() {
                this.classList.toggle("active");
            });
        });
    }

    // Próximo passo (se existir)
    const nextBtn = document.querySelector(".next-btn");
    if (nextBtn) {
        nextBtn.addEventListener("click", function() {
            // Lógica para próxima etapa
            alert("Próxima etapa do wizard!");
            // closeWizard(); // Descomente se quiser fechar após próxima etapa
        });
    }

    // Fechar com ESC
    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape" && wizardOverlay.classList.contains("active")) {
            closeWizard();
        }
    });
});