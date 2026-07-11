// MODEL: trabalha somente com os dados dos produtos.
const produtosExemplo = [
  {
    id: 1,
    nome: 'Câmera Instantânea',
    categoria: 'Fotografia',
    preco: 189.90,
    descricao: 'Uma câmera inspirada nas fotografias e memórias de Arcadia Bay.',
    imagem: 'images/camera.svg'
  },
  {
    id: 2,
    nome: 'Diário de Memórias',
    categoria: 'Papelaria',
    preco: 59.90,
    descricao: 'Caderno para registrar escolhas, desenhos e momentos importantes.',
    imagem: 'images/journal.svg'
  },
  {
    id: 3,
    nome: 'Pôster do Farol',
    categoria: 'Decoração',
    preco: 45.00,
    descricao: 'Pôster decorativo com o conhecido farol da cidade fictícia.',
    imagem: 'images/lighthouse.svg'
  },
  {
    id: 4,
    nome: 'Fita Cassete',
    categoria: 'Música',
    preco: 34.90,
    descricao: 'Item decorativo inspirado nas trilhas sonoras do jogo.',
    imagem: 'images/cassette.svg'
  }
];

const ProdutoModel = {
  async listar() {
    if (!supabaseConfigurado) {
      return [...produtosExemplo];
    }

    const { data, error } = await banco
      .from('produtos')
      .select('*')
      .order('id', { ascending: false });

    if (error) throw error;
    return data;
  },

  async cadastrar(produto) {
    if (!supabaseConfigurado) {
      throw new Error('Configure o Supabase para cadastrar produtos.');
    }

    const { data, error } = await banco
      .from('produtos')
      .insert(produto)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async editar(id, produto) {
    if (!supabaseConfigurado) {
      throw new Error('Configure o Supabase para editar produtos.');
    }

    const { data, error } = await banco
      .from('produtos')
      .update(produto)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async excluir(id) {
    if (!supabaseConfigurado) {
      throw new Error('Configure o Supabase para excluir produtos.');
    }

    const { error } = await banco
      .from('produtos')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};
