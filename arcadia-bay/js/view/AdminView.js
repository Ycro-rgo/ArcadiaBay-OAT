// VIEW: controla somente os elementos visuais do painel administrativo.
const AdminView = {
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

  mostrarTela(logado) {
    document.querySelector('#login-area').classList.toggle('escondido', logado);
    document.querySelector('#painel-area').classList.toggle('escondido', !logado);
  },

  mostrarMensagem(texto, tipo = '') {
    const mensagem = document.querySelector('#mensagem-admin');
    mensagem.textContent = texto;
    mensagem.className = `aviso ${tipo}`;
  },

  obterLogin() {
    const formulario = document.querySelector('#form-login');

    return {
      email: formulario.email.value.trim(),
      senha: formulario.senha.value
    };
  },

  obterProduto() {
    const formulario = document.querySelector('#form-produto');

    return {
      nome: formulario.nome.value.trim(),
      categoria: formulario.categoria.value.trim(),
      preco: Number(formulario.preco.value),
      descricao: formulario.descricao.value.trim(),
      imagem: formulario.imagem.value.trim() || 'images/camera.svg'
    };
  },

  mostrarProdutos(produtos) {
    const tabela = document.querySelector('#tabela-produtos');

    if (produtos.length === 0) {
      tabela.innerHTML = '<tr><td colspan="5">Nenhum produto encontrado.</td></tr>';
      return;
    }

    tabela.innerHTML = produtos.map(produto => `
      <tr>
        <td>${this.escaparHTML(produto.nome)}</td>
        <td>${this.escaparHTML(produto.categoria)}</td>
        <td>${this.moeda(produto.preco)}</td>
        <td>
          <button class="botao pequeno" data-acao="editar" data-id="${produto.id}">
            Editar
          </button>
        </td>
        <td>
          <button class="botao excluir pequeno" data-acao="excluir" data-id="${produto.id}">
            Excluir
          </button>
        </td>
      </tr>
    `).join('');
  },

  preencherFormulario(produto) {
    const formulario = document.querySelector('#form-produto');
    formulario.nome.value = produto.nome;
    formulario.categoria.value = produto.categoria;
    formulario.preco.value = produto.preco;
    formulario.descricao.value = produto.descricao;
    formulario.imagem.value = produto.imagem || '';
    document.querySelector('#titulo-formulario').textContent = 'Editar produto';
  },

  limparFormulario() {
    document.querySelector('#form-produto').reset();
    document.querySelector('#titulo-formulario').textContent = 'Cadastrar produto';
  },

  desativarLogin() {
    document
      .querySelectorAll('#form-login button')
      .forEach(botao => botao.disabled = true);
  }
};
