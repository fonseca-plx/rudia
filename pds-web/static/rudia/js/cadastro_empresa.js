document.addEventListener("DOMContentLoaded", function () {
  const primeiraEtapa = document.getElementById("primeira-etapa");
  const segundaEtapa = document.getElementById("segunda-etapa");
  const bolonas = document.querySelectorAll("#progresso-etapas-cadastro-empresa .bolona");
  const diasSemanaBtns = document.querySelectorAll(".dia-semana-empresa-btn");
  const formulario = document.getElementById("formulario-dados-empresa");
  const finalizarCadastroBtn = document.getElementById("finalizarCadastro");

  // Marca a primeira bolona como completa
  bolonas.forEach((bolona, idx) => {
    bolona.classList.toggle("etapa-completa", idx === 0);
  });

  // Toggle visual dos dias da semana
  diasSemanaBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      this.classList.toggle("active");
    });
  });

  // Ir da primeira para a segunda etapa
  formulario.addEventListener("submit", function (e) {
    e.preventDefault();
    primeiraEtapa.style.display = "none";
    segundaEtapa.style.display = "block";

    // Atualiza o progresso visual
    bolonas.forEach((bolona, idx) => {
      bolona.classList.add("etapa-completa");
    });
  });

  // Finalizar cadastro e redirecionar
  finalizarCadastroBtn.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = URL_INDEX;
  });
});
