// CONTROLLER: coordena login, pesquisa e CRUD de produtos.
const AdminController = {
  produtos: [],
  produtoEmEdicao: null,

  iniciar() {
    this.configurarEventos();
    this.verificarLogin();
  },

  configurarEventos() {
    document.querySelector('#form-login').addEventListener('submit', evento => {
      this.entrar(evento);
    });

    document.querySelector('#cadastrar-usuario').addEventListener('click', () => {
      this.cadastrarUsuario();
    });

    document.querySelector('#form-produto').addEventListener('submit', evento => {
      this.salvarProduto(evento);
    });

    document.querySelector('#busca-admin').addEventListener('input', evento => {
      this.pesquisar(evento.target.value);
    });

    document.querySelector('#tabela-produtos').addEventListener('click', evento => {
      this.tratarAcaoTabela(evento);
    });

    document.querySelector('#cancelar-edicao').addEventListener('click', () => {
      this.cancelarEdicao();
    });

    document.querySelector('#sair').addEventListener('click', () => {
      this.sair();
    });
  },

  async verificarLogin() {
    if (!supabaseConfigurado) {
      AdminView.mostrarMensagem('Configure o Supabase no arquivo js/config.js.', 'erro');
      AdminView.desativarLogin();
      return;
    }

    try {
      const sessao = await UsuarioModel.obterSessao();
      AdminView.mostrarTela(Boolean(sessao));

      if (sessao) {
        await this.carregarProdutos();
      }
    } catch (erro) {
      AdminView.mostrarMensagem('Não foi possível verificar o login.', 'erro');
    }
  },

  async entrar(evento) {
    evento.preventDefault();
    const { email, senha } = AdminView.obterLogin();

    try {
      await UsuarioModel.entrar(email, senha);
      AdminView.mostrarTela(true);
      AdminView.mostrarMensagem('Login realizado com sucesso.', 'sucesso');
      await this.carregarProdutos();
    } catch (erro) {
      AdminView.mostrarMensagem('E-mail ou senha incorretos.', 'erro');
    }
  },

  async cadastrarUsuario() {
    const { email, senha } = AdminView.obterLogin();

    if (!email || senha.length < 6) {
      AdminView.mostrarMensagem(
        'Informe um e-mail e uma senha com pelo menos 6 caracteres.',
        'erro'
      );
      return;
    }

    try {
      await UsuarioModel.cadastrar(email, senha);
      AdminView.mostrarMensagem(
        'Conta criada. Verifique o e-mail ou tente entrar.',
        'sucesso'
      );
    } catch (erro) {
      AdminView.mostrarMensagem(erro.message, 'erro');
    }
  },

  async carregarProdutos() {
    try {
      this.produtos = await ProdutoModel.listar();
      AdminView.mostrarProdutos(this.produtos);
    } catch (erro) {
      AdminView.mostrarMensagem('Erro ao carregar os produtos.', 'erro');
    }
  },

  async salvarProduto(evento) {
    evento.preventDefault();
    const produto = AdminView.obterProduto();

    try {
      if (this.produtoEmEdicao) {
        await ProdutoModel.editar(this.produtoEmEdicao, produto);
        AdminView.mostrarMensagem('Produto atualizado!', 'sucesso');
      } else {
        await ProdutoModel.cadastrar(produto);
        AdminView.mostrarMensagem('Produto cadastrado!', 'sucesso');
      }

      this.cancelarEdicao();
      await this.carregarProdutos();
    } catch (erro) {
      AdminView.mostrarMensagem(erro.message, 'erro');
    }
  },

  pesquisar(texto) {
    const termo = texto.toLowerCase().trim();

    const resultado = this.produtos.filter(produto =>
      produto.nome.toLowerCase().includes(termo) ||
      produto.categoria.toLowerCase().includes(termo)
    );

    AdminView.mostrarProdutos(resultado);
  },

  tratarAcaoTabela(evento) {
    const botao = evento.target.closest('button[data-acao]');
    if (!botao) return;

    const id = Number(botao.dataset.id);

    if (botao.dataset.acao === 'editar') {
      this.editarProduto(id);
    }

    if (botao.dataset.acao === 'excluir') {
      this.excluirProduto(id);
    }
  },

  editarProduto(id) {
    const produto = this.produtos.find(item => item.id === id);
    if (!produto) return;

    this.produtoEmEdicao = id;
    AdminView.preencherFormulario(produto);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  async excluirProduto(id) {
    if (!window.confirm('Deseja realmente excluir este produto?')) return;

    try {
      await ProdutoModel.excluir(id);
      AdminView.mostrarMensagem('Produto excluído.', 'sucesso');
      await this.carregarProdutos();
    } catch (erro) {
      AdminView.mostrarMensagem(erro.message, 'erro');
    }
  },

  cancelarEdicao() {
    this.produtoEmEdicao = null;
    AdminView.limparFormulario();
  },

  async sair() {
    try {
      await UsuarioModel.sair();
      AdminView.mostrarTela(false);
      AdminView.mostrarMensagem('Você saiu do sistema.', 'sucesso');
    } catch (erro) {
      AdminView.mostrarMensagem('Não foi possível sair.', 'erro');
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  AdminController.iniciar();
});
