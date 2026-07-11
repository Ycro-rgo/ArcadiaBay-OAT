// VIEW: cria e mostra os cards de produtos na página.
const ProdutoView = {
  moeda(valor) {
    return Number(valor).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  },

  escaparHTML(texto = '') {
    const caracteres = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };

    return String(texto).replace(/[&<>"']/g, caractere => caracteres[caractere]);
  },

  criarCard(produto) {
    const nome = this.escaparHTML(produto.nome);
    const categoria = this.escaparHTML(produto.categoria);
    const descricao = this.escaparHTML(produto.descricao);
    const imagem = this.escaparHTML(produto.imagem || 'images/camera.svg');

    return `
      <article class="produto-card">
        <img src="${imagem}" alt="${nome}">
        <div class="produto-info">
          <span>${categoria}</span>
          <h3>${nome}</h3>
          <p>${descricao}</p>
          <strong>${this.moeda(produto.preco)}</strong>
        </div>
      </article>
    `;
  },

  mostrarProdutos(produtos) {
    const lista = document.querySelector('#lista-produtos');
    if (!lista) return;

    if (produtos.length === 0) {
      lista.innerHTML = '<p class="aviso">Nenhum produto encontrado.</p>';
      return;
    }

    lista.innerHTML = produtos
      .map(produto => this.criarCard(produto))
      .join('');
  },

  mostrarErro(texto) {
    const lista = document.querySelector('#lista-produtos');
    if (lista) {
      lista.innerHTML = `<p class="aviso erro">${this.escaparHTML(texto)}</p>`;
    }
  }
};
