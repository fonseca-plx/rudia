(function () {
  const sections = [...document.querySelectorAll(".step-section")];
  const pills = [...document.querySelectorAll(".step-pill")];
  const btnVoltar = document.getElementById("btn-voltar");
  const btnResultado = document.getElementById("btn-resultado");
  const btnVoltarResumo = document.getElementById("btn-voltar-resumo");
  const modalSave = document.getElementById("modal-save-roteiro");
  const btnDescartar = document.getElementById("btn-descartar");

  let current = 0;
  const LAST_STEP = 3; // última etapa do wizard visível

  function showStep(idx) {
    current = Math.max(0, Math.min(idx, LAST_STEP));

    // Mostrar só a seção atual do wizard
    sections.forEach((sec) => {
      if (Number(sec.dataset.step) === current) {
        sec.classList.remove("d-none");
      } else {
        sec.classList.add("d-none");
      }
    });

    // Fecha o modal se estiver em algum passo do wizard
    if (current < LAST_STEP) {
      modalSave.classList.add("d-none");
    }

    // Atualiza as pills (indicadores do wizard)
    pills.forEach((p) => p.classList.remove("active"));
    if (current <= LAST_STEP) {
      pills[current].classList.add("active");
    }

    // Atualiza o texto do botão "Avançar" / "Resultado"
    if (current < LAST_STEP) {
      btnResultado.innerHTML = 'Avançar <i class="bi bi-chevron-right"></i>';
    } else {
      btnResultado.innerHTML = 'Resultado <i class="bi bi-chevron-right"></i>';
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function next() {
    showStep(current + 1);
  }

  function prev() {
    showStep(current - 1);
  }

  // Clique nas pills para navegar direto
  pills.forEach((pill, i) => {
    pill.addEventListener("click", () => showStep(i));
  });

  // Botão voltar do wizard
  btnVoltar && btnVoltar.addEventListener("click", prev);

  // Botão avançar/resultado
  btnResultado &&
    btnResultado.addEventListener("click", () => {
      if (current < LAST_STEP) {
        next();
      } else {
        // Última etapa - abrir modal
        modalSave.classList.remove("d-none");
      }
    });

  // Botão voltar dentro do modal fecha modal e volta para último passo
  btnVoltarResumo &&
    btnVoltarResumo.addEventListener("click", () => {
      modalSave.classList.add("d-none");
      showStep(LAST_STEP);
    });

  // Botão descartar fecha modal e volta para passo 0 (início)
  btnDescartar &&
    btnDescartar.addEventListener("click", () => {
      // Aqui poderia limpar o formulário se quiser
      modalSave.classList.add("d-none");
      showStep(0);
    });

  // Seleção visual dos cards (mantida igual)
  document.querySelectorAll(".service-card").forEach((label) => {
    const input = label.querySelector(".service-input");
    const group = label.dataset.group;

    input.addEventListener("change", () => {
      if (input.type === "radio") {
        document
          .querySelectorAll(`.service-card[data-group="${group}"]`)
          .forEach((l) => {
            l.classList.remove("selected");
            l.querySelector(".status-label").classList.add("d-none");
          });
      }

      if (input.checked) {
        label.classList.add("selected");
        label.querySelector(".status-label").classList.remove("d-none");
      } else {
        label.classList.remove("selected");
        label.querySelector(".status-label").classList.add("d-none");
      }
    });

    // Estado inicial da seleção
    if (input.checked) {
      label.classList.add("selected");
      label.querySelector(".status-label").classList.remove("d-none");
    }
  });

  // Inicializa no passo 0
  showStep(0);
})();
