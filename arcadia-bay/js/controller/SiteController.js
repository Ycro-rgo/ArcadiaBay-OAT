// CONTROLLER: controla recursos comuns das páginas públicas.
const SiteController = {
  iniciar() {
    this.configurarMenu();
    this.atualizarAno();
  },

  configurarMenu() {
    const botao = document.querySelector('#botao-menu');
    const menu = document.querySelector('#menu');

    if (!botao || !menu) return;

    botao.addEventListener('click', () => {
      menu.classList.toggle('aberto');
    });
  },

  atualizarAno() {
    const ano = document.querySelector('#ano');
    if (ano) ano.textContent = new Date().getFullYear();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  SiteController.iniciar();
});
