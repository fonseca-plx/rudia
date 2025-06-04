var parte = 1;

document.getElementById("login-form").addEventListener("submit", function(event) {
    event.preventDefault();

    if (parte === 1) {
        document.querySelector("#parte1-email").style.display = "none";
        document.querySelector("#parte2-senha").style.display = "block";
        document.querySelector("#senha").setAttribute("required", "true");

        document.querySelector("#titulo-da-etapa").textContent = "Crie uma senha para continuar";
        document.querySelector("#botao-continuar").textContent = "Criar Conta";

        // mostrar email resumido
        let miniMail = document.querySelector("#mini-email");
        let emailInput = document.querySelector("#email");
        miniMail.style.display = "block";
        miniMail.innerHTML = '<i class="bi bi-chevron-left"></i> ' + emailInput.value;

        document.querySelector("#login-com-redes-sociais").style.display = "none";

        parte = 2;
    } else {
        document.querySelector(".loginCadastro").style.display = "none";
        // Aqui você pode fazer um POST real ou mostrar mensagem de sucesso
    }
});
