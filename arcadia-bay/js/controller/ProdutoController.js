// CONTROLLER: recebe ações do usuário e liga Model e View.
const ProdutoController = {
  produtos: [],

  async iniciar() {
    if (!document.querySelector('#lista-produtos')) return;

    try {
      this.produtos = await ProdutoModel.listar();
      ProdutoView.mostrarProdutos(this.produtos);
      this.configurarPesquisa();
    } catch (erro) {
      ProdutoView.mostrarErro('Não foi possível carregar os produtos.');
      console.error(erro);
    }
  },

  configurarPesquisa() {
    const pesquisa = document.querySelector('#pesquisa');
    if (!pesquisa) return;

    pesquisa.addEventListener('input', () => {
      const termo = pesquisa.value.toLowerCase().trim();

      const resultado = this.produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termo) ||
        produto.categoria.toLowerCase().includes(termo)
      );

      ProdutoView.mostrarProdutos(resultado);
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ProdutoController.iniciar();
});
