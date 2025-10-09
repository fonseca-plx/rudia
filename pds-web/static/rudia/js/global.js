

function menuShow() {
    let menuMobile = document.querySelector('.menu-mobile');
    let icon = document.getElementById('iconMenu');

    if (menuMobile.classList.contains('open')) {
        menuMobile.classList.remove('open');
        icon.classList.remove('bi-x');      // Ícone de "fechar"
        icon.classList.add('bi-list');      // Ícone de "hambúrguer"
    } else {
        menuMobile.classList.add('open');
        icon.classList.remove('bi-list');
        icon.classList.add('bi-x');         // Muda para "X" quando aberto
    }
}
