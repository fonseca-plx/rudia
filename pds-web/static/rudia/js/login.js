
document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('login-form-ajax');
    const loginModal = document.getElementById('loginModal'); // O ID do seu modal

    if (loginForm) {
        loginForm.addEventListener('submit', function (event) {
            event.preventDefault(); // Impede o envio tradicional do formulário

            const formData = new FormData(loginForm);
            const url = loginForm.action;

            // Limpa mensagens de erro anteriores
            document.getElementById('form-non-field-errors').innerHTML = '';
            document.getElementById('username-errors').innerHTML = '';
            document.getElementById('password-errors').innerHTML = '';

            fetch(url, {
                method: 'POST',
                
                body: formData,
                headers: {
                    'X-Requested-With': 'XMLHttpRequest' ,// Indica ao Django que é uma requisição Ajax
                    "X-CSRFToken": document.querySelector("[name=csrfmiddlewaretoken]").value
                }
            })
                .then(response => response.json()) // Espera uma resposta JSON
                .then(data => {
                    if (data.success) {
                        // Login bem-sucedido
                        // Esconde o modal (Bootstrap JS)
                        const modalInstance = bootstrap.Modal.getInstance(loginModal) || new bootstrap.Modal(loginModal);
                        modalInstance.hide();
                        // Redireciona o navegador para a URL de sucesso
                        window.location.href = data.redirect_url;
                    } else {
                        // Login falhou - Exibe os erros no modal
                        if (data.errors) {
                            if (data.errors.non_field_errors) {
                                const nonFieldErrorsDiv = document.getElementById('form-non-field-errors');
                                data.errors.non_field_errors.forEach(error => {
                                    nonFieldErrorsDiv.innerHTML += `<p class="mb-0">${error}</p>`;
                                });
                            }
                            if (data.errors.username) {
                                const usernameErrorsDiv = document.getElementById('username-errors');
                                data.errors.username.forEach(error => {
                                    usernameErrorsDiv.innerHTML += `<p class="mb-0">${error}</p>`;
                                });
                            }
                            if (data.errors.password) {
                                const passwordErrorsDiv = document.getElementById('password-errors');
                                data.errors.password.forEach(error => {
                                    passwordErrorsDiv.innerHTML += `<p class="mb-0">${error}</p>`;
                                });
                            }
                            // Opcional: Adicionar classe 'is-invalid' para destacar campos com erro
                            if (data.errors.username) {
                                loginForm.elements['username'].classList.add('is-invalid');
                            } else {
                                loginForm.elements['username'].classList.remove('is-invalid');
                            }
                            if (data.errors.password) {
                                loginForm.elements['password'].classList.add('is-invalid');
                            } else {
                                loginForm.elements['password'].classList.remove('is-invalid');
                            }
                        }
                    }
                })
                .catch(error => {
                    console.error('Erro na requisição Ajax:', error);
                    // Opcional: Exibir uma mensagem de erro genérica no modal para problemas de rede/servidor
                    document.getElementById('form-non-field-errors').innerHTML = '<p class="text-danger">Ocorreu um erro inesperado. Tente novamente.</p>';
                });
        });
    }

    // Opcional: Limpar erros quando o modal for fechado
    if (loginModal) {
        loginModal.addEventListener('hidden.bs.modal', function () {
            loginForm.reset(); // Limpa os campos do formulário
            document.getElementById('form-non-field-errors').innerHTML = '';
            document.getElementById('username-errors').innerHTML = '';
            document.getElementById('password-errors').innerHTML = '';
            // Remove classes de validação do Bootstrap
            loginForm.elements['username'].classList.remove('is-invalid');
            loginForm.elements['password'].classList.remove('is-invalid');
        });
    }
});