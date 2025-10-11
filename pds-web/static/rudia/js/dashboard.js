document.addEventListener('DOMContentLoaded', function() {
    // Seleciona todos os botões e seções
    const buttons = document.querySelectorAll('.selecionar-secao-dashboard button');
    const sections = document.querySelectorAll('.container-personalizado .secao-rudia');
    
    // Verifica se há botões e seções
    if (buttons.length === 0 || sections.length === 0) return;
    
    // Esconde todas as seções exceto a primeira
    function hideAllSections() {
        sections.forEach((section, index) => {
            if (index === 0) {
                section.style.display = 'block'; // Mostra a primeira seção por padrão
            } else {
                section.style.display = 'none'; // Esconde as outras
            }
        });
    }
    
    // Inicializa escondendo todas as seções exceto a primeira
    hideAllSections();
    
    // Adiciona evento de clique para cada botão
    buttons.forEach((button, index) => {
        button.addEventListener('click', function() {
            // Remove a classe 'active' de todos os botões
            buttons.forEach(btn => {
                btn.classList.remove('active');
                btn.classList.remove('btn-success');
                btn.classList.add('btn-outline-success');
            });
            
            // Adiciona a classe 'active' ao botão clicado
            this.classList.add('active');
            this.classList.remove('btn-outline-success');
            this.classList.add('btn-success');
            
            // Esconde todas as seções
            sections.forEach(section => {
                section.style.display = 'none';
            });
            
            // Mostra apenas a seção correspondente ao botão clicado
            if (sections[index]) {
                sections[index].style.display = 'block';
            }
        });
    });
    
    // Ativa o primeiro botão por padrão
    if (buttons[0]) {
        buttons[0].classList.add('active');
        buttons[0].classList.remove('btn-outline-success');
        buttons[0].classList.add('btn-success');
    }
});